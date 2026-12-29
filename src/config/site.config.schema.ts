import { z } from 'zod'

/** Validated slice of config; extra keys are preserved via parse + `as typeof siteConfigRaw`. */
export const siteConfigSchema = z.looseObject({
  brand: z.object({
    name: z.string().min(1),
    tagline: z.string(),
    logo: z.string(),
  }),
  nav: z.object({
    links: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
      }),
    ),
    cta: z.object({
      label: z.string(),
      href: z.string(),
    }),
  }),
  seo: z.object({
    siteUrl: z.url(),
    description: z.string().min(1),
    defaultOgImage: z.string().optional(),
    twitterHandle: z.string().optional(),
    lang: z.string().min(2),
  }),
  purchase: z.object({
    stripePaymentLink: z.union([z.literal(''), z.url({ protocol: /^https$/ })]),
    supportEmail: z.union([z.literal(''), z.email()]),
    price: z.string().min(1),
    buyLabel: z.string().min(1),
  }),
})

export type SiteConfigInput = z.input<typeof siteConfigSchema>
