import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { afterEach, beforeEach, mock, test } from 'node:test'
import download from '../netlify/functions/download.mts'

const DAY = 24 * 60 * 60
const now = () => Math.floor(Date.now() / 1000)
const paid = () => ({ status: 'complete', payment_status: 'paid', payment_link: 'plink_ours', created: now() })

function stripeAnswers(body: object, status = 200) {
  return mock.method(globalThis, 'fetch', async () => Response.json(body, { status }))
}
const get = (query: string) => download(new Request(`https://site.test/api/download${query}`))

async function expectProblem(response: Response, status: number, reason: string) {
  assert.equal(response.status, status)
  assert.deepEqual(await response.json(), { ok: false, reason })
}

beforeEach(() => {
  process.env.STRIPE_SECRET_KEY = 'rk_test_x'
  process.env.STRIPE_PAYMENT_LINK_ID = 'plink_ours'
  mock.method(console, 'error', () => {})
})
afterEach(() => mock.restoreAll())

test('sends the app file to a buyer', async () => {
  stripeAnswers(paid())
  const response = await get('?session_id=cs_test_abc')
  assert.equal(response.status, 200)
  assert.match(response.headers.get('Content-Disposition') ?? '', /attachment/)
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile('private/index.html'))
})

test('check=1 answers without the file', async () => {
  stripeAnswers(paid())
  const body = await (await get('?session_id=cs_test_abc&check=1')).json()
  assert.equal(body.ok, true)
  assert.ok(body.expiresAt > Date.now() + 29 * DAY * 1000)
})

test('refuses a missing or malformed ID without asking Stripe', async () => {
  const stripe = stripeAnswers(paid())
  await expectProblem(await get(''), 403, 'invalid')
  await expectProblem(await get('?session_id=cs_test_a/../../charges'), 403, 'invalid')
  assert.equal(stripe.mock.callCount(), 0)
})

test('refuses an ID that Stripe does not know', async () => {
  stripeAnswers({}, 404)
  await expectProblem(await get('?session_id=cs_test_abc'), 403, 'invalid')
})

test('refuses a payment for another product', async () => {
  stripeAnswers({ ...paid(), payment_link: 'plink_other' })
  await expectProblem(await get('?session_id=cs_test_abc'), 403, 'invalid')
})

test('refuses an unfinished checkout', async () => {
  stripeAnswers({ ...paid(), status: 'open', payment_status: 'unpaid' })
  await expectProblem(await get('?session_id=cs_test_abc'), 403, 'invalid')
})

test('asks to wait while the payment is processing', async () => {
  stripeAnswers({ ...paid(), payment_status: 'unpaid' })
  await expectProblem(await get('?session_id=cs_test_abc'), 409, 'processing')
})

test('refuses after 30 days', async () => {
  stripeAnswers({ ...paid(), created: now() - 31 * DAY })
  await expectProblem(await get('?session_id=cs_test_abc'), 410, 'expired')
})

test('reports a wrong key or missing settings as unavailable', async () => {
  stripeAnswers({}, 401)
  await expectProblem(await get('?session_id=cs_test_abc'), 503, 'unavailable')
  delete process.env.STRIPE_SECRET_KEY
  await expectProblem(await get('?session_id=cs_test_abc'), 503, 'unavailable')
})
