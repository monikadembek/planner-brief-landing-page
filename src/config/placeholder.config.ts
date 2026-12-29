/**
 * PLACEHOLDER TEXT for sections that are not on the page.
 *
 * To use a section: replace its [PLACEHOLDER] text below with real content, then import
 * the component in src/pages/index.astro. Never publish placeholder text, and use only
 * real customers, numbers and certificates.
 */

const avatar =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%2387929f'/%3E%3Ccircle cx='40' cy='31' r='14' fill='%23fff'/%3E%3Cpath d='M12 80a28 28 0 0 1 56 0z' fill='%23fff'/%3E%3C/svg%3E"

const cta = { label: '[PLACEHOLDER] Button', href: '#' }
const text = '[PLACEHOLDER] One or two sentences of text.'

const feature = (icon: string) => ({ icon, title: '[PLACEHOLDER] Feature', description: text })
const tab = (number: number, icon: string) => ({
  label: `[PLACEHOLDER] Tab ${number}`,
  icon,
  summary: text,
  cta,
  features: [feature('check'), feature('note'), feature('calendar'), feature('star')],
})
const plan = (name: string, featured: boolean) => ({
  name: `[PLACEHOLDER] ${name}`,
  description: text,
  monthlyPrice: 0,
  yearlyPrice: 0,
  featured,
  featuredLabel: '[PLACEHOLDER] Label',
  features: ['[PLACEHOLDER] Feature 1', '[PLACEHOLDER] Feature 2', '[PLACEHOLDER] Feature 3'],
  cta,
})

export const placeholderSections = {
  /** Stats.astro */
  stats: {
    items: [
      { value: '00', label: '[PLACEHOLDER] Number 1' },
      { value: '00', label: '[PLACEHOLDER] Number 2' },
      { value: '00', label: '[PLACEHOLDER] Number 3' },
      { value: '00', label: '[PLACEHOLDER] Number 4' },
    ],
  },

  /** LogoCloud.astro. An id from src/data/logocloud-logo-paths.ts shows a logo, any other id shows the name. */
  logocloud: {
    title: '[PLACEHOLDER] Title above the logos',
    logos: [
      { name: '[LOGO 1]', id: 'placeholder-1' },
      { name: '[LOGO 2]', id: 'placeholder-2' },
      { name: '[LOGO 3]', id: 'placeholder-3' },
    ],
  },

  /** Testimonials.astro. Real quotes only, with permission. */
  testimonials: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Testimonials title',
    description: text,
    items: [1, 2, 3].map((number) => ({
      name: `[PLACEHOLDER] Customer ${number}`,
      role: '[PLACEHOLDER] Role or shop',
      avatar,
      text: '[PLACEHOLDER] A real quote from this customer.',
      /** The rating this customer gave, 0 to 5. With 0 no stars are shown. */
      stars: 0,
    })),
  },

  /** ComparisonTable.astro */
  comparison: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Comparison title',
    description: text,
    highlightLabel: '[PLACEHOLDER] Label',
    columns: [
      { name: '[PLACEHOLDER] A', price: '$0', highlighted: false, cta },
      { name: '[PLACEHOLDER] B', price: '$0', highlighted: true, cta },
    ],
    rows: [
      { feature: '[PLACEHOLDER] Row 1', tooltip: '[PLACEHOLDER] Tooltip', values: ['0', '00'] },
      { feature: '[PLACEHOLDER] Row 2', values: [false, true] },
    ] as { feature: string; tooltip?: string; values: (string | boolean)[] }[],
  },

  /** Integrations.astro */
  integrations: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Integrations title',
    description: text,
    categories: [
      { id: 'one', label: '[PLACEHOLDER] Category 1' },
      { id: 'two', label: '[PLACEHOLDER] Category 2' },
    ],
    items: [
      { name: '[PLACEHOLDER] Tool 1', icon: 'puzzle', category: 'one', categoryLabel: '[PLACEHOLDER] Category 1', description: text },
      { name: '[PLACEHOLDER] Tool 2', icon: 'puzzle', category: 'two', categoryLabel: '[PLACEHOLDER] Category 2', description: text },
    ],
    cta: { text: '[PLACEHOLDER] Question?', ...cta },
  },

  /** ContactForm.astro. Set forms.contactAction or contactNetlify below first. */
  contact: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Contact title',
    description: text,
    channels: [
      { icon: 'mail', label: '[PLACEHOLDER] Email', href: '#', value: '[PLACEHOLDER] address' },
    ],
    topics: [
      { label: '[PLACEHOLDER] Topic 1', value: 'topic-1' },
      { label: '[PLACEHOLDER] Topic 2', value: 'topic-2' },
    ],
    cta: '[PLACEHOLDER] Send',
  },

  /** Newsletter.astro. Set forms.newsletterAction or newsletterNetlify below first. */
  newsletter: {
    title: '[PLACEHOLDER] Newsletter title',
    description: text,
    placeholder: '[PLACEHOLDER] Your email',
    cta,
    note: '[PLACEHOLDER] Small text below the form',
  },

  /**
   * Where the two forms send their data. While these are empty the forms send nothing,
   * but still show a success message, so do not publish them like this.
   */
  forms: {
    contactAction: '',
    newsletterAction: '',
    contactNetlify: false,
    newsletterNetlify: false,
  },

  /** Team.astro */
  team: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Team title',
    description: text,
    members: [1, 2].map((number) => ({
      name: `[PLACEHOLDER] Person ${number}`,
      role: '[PLACEHOLDER] Role',
      bio: text,
      avatar,
      socials: [{ platform: '[PLACEHOLDER] LinkedIn', icon: 'linkedin', href: '#' }],
    })),
  },

  /** TrustBadges.astro. Only certificates you really hold. */
  trust: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Trust title',
    description: text,
    badges: [
      { icon: 'shield', label: '[PLACEHOLDER] Promise 1', description: text },
      { icon: 'lock', label: '[PLACEHOLDER] Promise 2', description: text },
      { icon: 'download', label: '[PLACEHOLDER] Promise 3', description: text },
    ],
    certificationsLabel: '[PLACEHOLDER] Label',
    certifications: [{ name: '[PLACEHOLDER] Certificate', icon: 'check-circle' }],
  },

  /** FeatureTabs.astro */
  featureTabs: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Feature tabs title',
    description: text,
    tabs: [tab(1, 'note'), tab(2, 'calendar')],
  },

  /** Roadmap.astro. The status is done, in-progress or planned. */
  roadmap: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Roadmap title',
    description: text,
    items: ['done', 'in-progress', 'planned'].map((status, i) => ({
      period: '[PLACEHOLDER] Date',
      title: `[PLACEHOLDER] Step ${i + 1}`,
      description: text,
      status,
      tags: ['[PLACEHOLDER] Tag'],
    })),
  },

  /** BlogPreview.astro */
  blog: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Blog title',
    description: text,
    posts: [1, 2, 3].map((number) => ({
      title: `[PLACEHOLDER] Post ${number}`,
      excerpt: text,
      category: '[PLACEHOLDER] Topic',
      icon: 'note',
      date: '[PLACEHOLDER] Date',
      readTime: '0 min read',
      href: '#',
      author: { name: '[PLACEHOLDER] Author', avatar },
    })),
    cta,
  },

  /** PricingPlans.astro: several plans with a monthly/yearly switch. The page uses Pricing.astro instead. */
  pricingPlans: {
    badge: '[PLACEHOLDER] Badge',
    title: '[PLACEHOLDER] Plans title',
    description: text,
    saveLabel: '[PLACEHOLDER] Saving',
    plans: [plan('Plan 1', false), plan('Plan 2', true), plan('Plan 3', false)],
  },
}
