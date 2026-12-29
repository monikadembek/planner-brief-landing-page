/**
 * SITE CONFIGURATION
 * All text and settings of the landing page. The source text is docs/landing-page-content.md.
 */

import { siteConfigSchema } from './site.config.schema'
import { placeholderSections } from './placeholder.config'

/** ---- Fill these in before publishing ---- */

/** Stripe Payment Link, e.g. https://buy.stripe.com/... While empty, the buy button is shown as not available. */
const stripePaymentLink: string = ''
/** Address for questions and refunds. While empty, the page says "contact us" and hides the Contact link. */
const supportEmail: string = 'tshirtsclub.contact@gmail.com'
/** The real address of this site. Also update public/robots.txt. */
const siteUrl = 'https://your-domain.com'

const price = '$27'
const buyLabel = `Get Planner Brief Studio for ${price}`

const siteConfigRaw = {
  /** Text of the sections that are not on the page */
  ...placeholderSections,

  brand: {
    name: 'Planner Brief Studio',
    tagline: 'AI Prompt Builder for Digital Planners',
    logo: '/logo.svg',
  },

  purchase: {
    stripePaymentLink,
    supportEmail,
    price,
    buyLabel,
  },

  nav: {
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'What you get', href: '/#what-you-get' },
      { label: 'Examples', href: '/#examples' },
      { label: 'Price', href: '/#price' },
      { label: 'Questions', href: '/#questions' },
    ],
    cta: { label: 'Get the app', href: '/#price' },
  },

  seo: {
    siteUrl,
    description:
      'Choose the type, pages, sections and style of your planner. Get a detailed prompt for ChatGPT, Claude, Gemini or Canva AI, plus prompts for your shop listing.',
    defaultOgImage: '/images/og.png',
    twitterHandle: undefined as string | undefined,
    lang: 'en',
  },

  /**
   * ---- Umami Analytics ----
   * Set PUBLIC_UMAMI_WEBSITE_ID in your .env file to enable analytics.
   * Change src only if you use a self-hosted Umami instance.
   */
  umami: {
    src: 'https://cloud.umami.is/script.js' as string,
  },

  hero: {
    title: 'Design your planner.\nGet the prompt.',
    description:
      'Planner Brief Studio turns your choices into a detailed prompt for a printable or digital planner. Paste it into ChatGPT, Claude, Gemini or Canva AI, which then makes the planner.',
    primaryCta: { label: buyLabel, href: '/#price' },
    secondaryCta: { label: 'See how it works', href: '/#how-it-works' },
    note: 'One-time payment. No subscription. No account needed.',
    image: {
      src: '/images/builder.webp',
      alt: 'The Planner Brief Studio builder, with the form on the left and a preview sketch of an ADHD planner on the right',
    },
  },

  problem: {
    title: '"Make me an ADHD planner" is not enough',
    paragraphs: [
      'A short prompt leaves the AI to guess everything that matters: which pages to include, what goes on them, how much room there is to write, and where the links lead. You then spend the rest of the chat correcting it.',
      'A good planner prompt answers those questions first. Writing one by hand is slow, and you start again for every new planner.',
    ],
    quick: { title: 'A quick prompt', text: '"Make me an ADHD planner."' },
    detailed: {
      title: 'A prompt from Planner Brief Studio',
      items: [
        'Every page listed, with its purpose and number of copies',
        '"Text is at least 9 pt, and every writing row is at least 9 mm high."',
        '"On a daily page, the week tab opens that day\'s own week, not week 1."',
        '"Do not create the planner yet. First review the sections and pages above."',
      ],
    },
  },

  howItWorks: {
    title: 'From idea to finished planner in three steps',
    steps: [
      {
        number: 1,
        title: 'Choose',
        description:
          'Start from a ready-made idea or a blank form. Pick the planner type, audience, pages, sections and look. The preview sketch changes as you go.',
      },
      {
        number: 2,
        title: 'Generate',
        description:
          'Press one button to get a prompt written for the AI tool you chose. You can edit it before you copy it.',
      },
      {
        number: 3,
        title: 'Paste and check',
        description:
          'ChatGPT, Claude and Gemini first suggest improvements and wait for your approval, then make the planner. Canva AI starts designing straight away. Check the result and ask for corrections in the same chat.',
      },
    ],
    note: {
      label: 'Important:',
      text: 'the app writes the prompt. Your AI tool makes the planner, so you need access to one. To get good results it is recommended to use higher, more capable models, like Claude Opus, Gemini or ChatGPT Pro models.',
    },
  },

  make: {
    title: 'One page or a whole year',
    items: [
      { icon: 'note', title: 'Single-page planners', text: 'to print or fill in' },
      {
        icon: 'calendar',
        title: 'Multi-page planners',
        text: 'for one, three, six or twelve months, or as a template set with one of each page',
      },
      {
        icon: 'chart',
        title: 'Trackers',
        text: 'for habits, mood, symptoms, savings, debt payoff and reading',
      },
      {
        icon: 'check-clipboard',
        title: 'Checklists',
        text: 'for cleaning, packing, moving house and weddings',
      },
    ],
    text: 'Choose A4, A5, US Letter or the screen size of a popular tablet or phone. Then say how the planner will be used: printed, written on with a stylus, or filled in by typing. The prompt changes to suit.',
  },

  features: {
    title: 'Everything you need to describe a planner well',
    items: [
      {
        title: 'Suggestions that fit your buyer',
        description:
          'Choose from 31 planner types and 10 trackers and checklists. The app suggests sections and pages for the type and audience, from a project list for freelancers to a shift schedule for nurses. Untick, reorder or add your own.',
        image: '/images/page-picker.webp',
        alt: 'The page picker: a list of planner pages with tick boxes, page counts and arrows to reorder them',
      },
      {
        title: '17 ready-made ideas',
        description:
          'Open an idea such as a Night-Shift Nurse Planner, a Homeschool Week Planner or a Single-Parent Budget Planner. The form is filled in for you, and you can change every choice.',
        image: '/images/ready-made-ideas.webp',
        alt: 'The New Planner page with cards for ready-made planner ideas, grouped by topic',
      },
      {
        title: 'A look of your own',
        description:
          'Combine 19 aesthetics with 11 colour palettes, or enter your own colours. Set the fonts, graphics, layout and writing space.',
        image: '/images/palettes.webp',
        alt: 'The same preview sketch in eight of the colour palettes',
        imagePosition: 'center',
      },
      {
        title: 'Prompts that suit the tool',
        description:
          'An AI assistant, Canva AI and an image generator each need different instructions. Pick your tool and the app writes for it.',
        image: '/images/ai-tool.webp',
        alt: 'The Target AI Tool field set to Canva AI, above the other planner format fields',
      },
      {
        title: 'Variations of planners you like',
        description:
          'Turn one planner into another for a new audience, topic or colour palette. The original stays as it is.',
        image: '/images/variation.webp',
        alt: 'The variation form, with fields for a new audience, topic and colour palette',
      },
      {
        title: 'All your planners in one place',
        description:
          'Save up to 200 planners in your browser. Reopen, rename or duplicate them, and download a backup file.',
        image: '/images/my-planners.webp',
        alt: 'The My Planners page, with buttons to open, rename, duplicate or vary each saved planner',
      },
    ],
  },

  listing: {
    title: 'Selling it? The listing prompts are ready too',
    intro: 'With each planner prompt you also get:',
    items: [
      {
        title: 'A shop listing prompt',
        text: 'that asks for three title options, 13 tags, a description and an AI disclosure, written for Etsy',
      },
      {
        title: 'Four listing image prompts',
        text: "for a cover, what's inside, the size and the features",
      },
    ],
    text: 'The image prompts use pictures of your own finished pages, so buyers see what they will really get. The listing prompt tells the AI not to invent features, reviews or sales numbers.',
    image: {
      src: '/images/prompts.webp',
      alt: 'Three tabs above a generated prompt: Planner Prompt, Shop Listing Prompt and Listing Images Prompts',
    },
  },

  /**
   * Choices and extracts are copied from the app. The pictures are its preview sketches.
   * When you have finished planners to show, swap the pictures, name the AI tool and
   * change the title to "See the choices, the prompt and the planner".
   */
  examples: {
    title: 'See the choices and the prompt',
    imageNote: 'Preview sketch from the app, not the finished planner',
    items: [
      {
        name: 'ADHD College Planner',
        image: '/images/sketch-adhd.webp',
        choices: ['Multi-page, full year', 'Stylus', 'College students', 'Clean Minimal', 'Blue Tones'],
        extract:
          'Low battery day, 1 page: a very short page for hard days: one task, a two-minute version, basic care, what can wait.',
      },
      {
        name: 'Postpartum Daily Page',
        image: '/images/sketch-postpartum.webp',
        choices: ['Single page', 'Print', 'New parents', 'Soft Feminine', 'Pink Tones'],
        extract:
          'Fit everything on one page. Keep every approved section. If space runs out, use fewer writing rows in the less important sections.',
      },
      {
        name: 'Family Packing Checklist',
        image: '/images/sketch-packing.webp',
        choices: ['One page', 'Print', 'Families', 'Coastal', 'Blue Tones'],
        extract:
          'Write 5 to 8 short, useful items in each list, each with its own tick box, and add two blank lines with tick boxes.',
      },
    ],
  },

  fit: {
    title: 'Is it right for you?',
    good: {
      title: 'A good fit if you',
      items: [
        'sell planners, or want to start, and need more than one idea',
        'like deciding what goes into a product and leaving the prompt writing to a tool',
        'already use ChatGPT, Claude, Gemini or Canva, or are happy to try',
      ],
    },
    bad: {
      title: 'Not a good fit if you',
      items: [
        'want a finished PDF at the press of a button',
        'need calendar dates printed on the pages, because the multi-page planners are undated',
        'do not want to check and correct what an AI tool makes',
      ],
    },
  },

  pricing: {
    title: 'One price, no subscription',
    features: [
      'The complete builder, with unlimited prompts',
      '31 planner types, 10 trackers and checklists, 17 ready-made ideas',
      'Prompts for ChatGPT, Claude, Gemini, Canva AI and image generators',
      'Shop listing and listing image prompts',
      'A built-in guide',
      'Fixes and updates to this version',
      'The right to sell the planners you make',
    ],
    note: `One-time payment. 14-day refund: if it is not for you, ${supportEmail ? `email ${supportEmail}` : 'contact us'}. Your AI tool is not included.`,
  },

  faq: {
    title: 'Questions before you buy',
    items: [
      {
        question: 'Does the app make the planner?',
        answer: 'No. It writes the instructions, and your AI tool makes the planner from them.',
      },
      {
        question: 'Which AI tool should I choose?',
        answer:
          'Choose ChatGPT or Claude for a planner with typing fields. Canva AI suits you if you want to edit the design in Canva. ChatGPT Images and Gemini Images make flat pictures without links or typing fields. Other AI assistants can use the general prompt.',
      },
      {
        question: 'Do I need a paid AI plan?',
        answer:
          'The app does not require one, but each AI tool sets its own limits. Long planners use much more of your allowance than single pages, so try a single page or a template set first.',
      },
      {
        question: 'Will the result be perfect?',
        answer:
          'Not always. AI tools can misspell words, cut off text or miss a link. The prompt asks the tool to check its work, but look at every page yourself before you use or sell it.',
      },
      {
        question: 'Can I sell the planners I make?',
        answer:
          'Yes, our licence lets you sell them as often as you like. You may not resell or share the app itself. Also check the terms of your AI tool and the rules of your shop.',
      },
      {
        question: 'Does Etsy allow planners made with AI?',
        answer:
          'Etsy has rules on AI, including telling buyers when AI was used, and it changes them from time to time. Read its current rules before you list a planner. We cannot promise that a shop will accept a product.',
      },
      {
        question: 'What do I receive, and what does it run on?',
        answer:
          'A file that opens in a current web browser. There is nothing to install and no account to create.',
      },
      {
        question: 'Where are my planners saved?',
        answer:
          'In your browser, on your device. We do not receive them. Clearing your browser data deletes them, so download a backup now and then. The backup file also moves your planners to another computer.',
      },
      {
        question: 'Can I make dated planners?',
        answer:
          'Not at the moment. Multi-page planners are undated, so your buyers can start at any time of year.',
      },
      {
        question: 'Can I get a refund?',
        answer: `Yes, within 14 days of buying. ${supportEmail ? `Email ${supportEmail}.` : 'Contact us.'}`,
      },
    ],
  },

  closing: {
    title: 'Your next planner starts with a good brief',
    description: 'Pick an idea, make it yours and copy the prompt.',
    note: 'One-time payment. 14-day refund.',
  },

  footer: {
    links: [
      ...(supportEmail ? [{ label: 'Contact', href: `mailto:${supportEmail}` }] : []),
      { label: 'Licence', href: '/licence' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Refunds', href: '/refunds' },
    ],
    disclaimer:
      'Planner Brief Studio is an independent product. It is not connected with or endorsed by OpenAI, Anthropic, Google, Canva or Etsy. Their names belong to their owners.',
  },
}

export const siteConfig = siteConfigSchema.parse(siteConfigRaw) as typeof siteConfigRaw
export type SiteConfig = typeof siteConfig
