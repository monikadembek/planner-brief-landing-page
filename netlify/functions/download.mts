/**
 * Gives buyers the app file after checking their payment with Stripe.
 *
 * GET /api/download?session_id=cs_...          sends the file
 * GET /api/download?session_id=cs_...&check=1  only says whether the file is available
 *
 * Environment variables (set in Netlify, never in the code):
 * - STRIPE_SECRET_KEY: restricted key with read access to Checkout Sessions
 * - STRIPE_PAYMENT_LINK_ID: plink_..., so that payments for other products do not unlock this file
 */

import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const LINK_VALID_DAYS = 30
const APP_FILE = 'private/index.html'
const DOWNLOAD_NAME = 'planner-brief-studio.html'

type Problem = 'invalid' | 'processing' | 'expired' | 'unavailable'

const STATUS: Record<Problem, number> = { invalid: 403, processing: 409, expired: 410, unavailable: 503 }

/** The parts of a Stripe Checkout Session used here */
interface CheckoutSession {
  status: 'open' | 'complete' | 'expired' | null
  payment_status: 'paid' | 'unpaid' | 'no_payment_required'
  payment_link: string | null
  /** Seconds since 1970 */
  created: number
}

const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }

function problem(reason: Problem): Response {
  return Response.json({ ok: false, reason }, { status: STATUS[reason], headers })
}

export default async function download(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams
  const sessionId = params.get('session_id') ?? ''
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return problem('invalid')

  const key = process.env.STRIPE_SECRET_KEY
  const paymentLinkId = process.env.STRIPE_PAYMENT_LINK_ID
  if (!key || !paymentLinkId) {
    console.error('STRIPE_SECRET_KEY or STRIPE_PAYMENT_LINK_ID is not set')
    return problem('unavailable')
  }

  try {
    const stripeResponse = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(10_000),
    })
    if (stripeResponse.status === 404) return problem('invalid')
    if (!stripeResponse.ok) {
      console.error(`Stripe answered with status ${stripeResponse.status}`)
      return problem('unavailable')
    }

    const session = (await stripeResponse.json()) as CheckoutSession
    if (session.payment_link !== paymentLinkId || session.status !== 'complete') return problem('invalid')
    // Some payment methods, such as bank debits, take days to confirm
    if (session.payment_status === 'unpaid') return problem('processing')

    const expiresAt = (session.created + LINK_VALID_DAYS * 24 * 60 * 60) * 1000
    if (Date.now() > expiresAt) return problem('expired')

    if (params.has('check')) return Response.json({ ok: true, expiresAt }, { headers })

    const file = await readFile(resolve(APP_FILE))
    return new Response(new Uint8Array(file), {
      headers: {
        ...headers,
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': `attachment; filename="${DOWNLOAD_NAME}"`,
      },
    })
  } catch (error) {
    console.error('Download failed:', error)
    return problem('unavailable')
  }
}

export const config = { path: '/api/download', method: 'GET' }
