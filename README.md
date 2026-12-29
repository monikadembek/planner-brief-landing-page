# Planner Brief Studio landing page

The page that presents and sells Planner Brief Studio, built with [Astro](https://astro.build) from the Astrolify starter.

## Stack

- **Astro** — static-first framework with island architecture
- **TypeScript** — type-safe config and components
- **CSS custom properties** — design token system (`--ac-*`), no Tailwind dependency
- **Vanilla TS** — progressive enhancement only (slider, theme switch, accordion, tabs)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Configuration

All content lives in `src/config/site.config.ts`. Fill in the three values at the top before publishing:

- `stripePaymentLink`: until it is set, the buy buttons are disabled and say that checkout is not open yet
- `supportEmail`: until it is set, the page says "contact us" and has no Contact link
- `siteUrl`: also change the address in `public/robots.txt`

Never put the app file (`docs/index.html`) in `public/`: everything there can be downloaded for free.

## Sections that are not on the page

Testimonials, Team, Roadmap and other spare sections are in `src/components/`. Their text is in `src/config/placeholder.config.ts`, marked `[PLACEHOLDER]`. To use one, replace its text and add the component to `src/pages/index.astro`.

## Project structure

```
src/
├── components/       # Astro components (one per section)
├── config/
│   └── site.config.ts  # ← edit this to customize the page
├── data/
│   └── icons.ts      # SVG icon paths (ui, features, social)
├── layouts/
│   └── Layout.astro  # HTML shell, theme init, SEO meta
├── pages/
│   └── index.astro   # Page composition
├── styles/
│   └── globals.css   # Design tokens and global utilities
└── utils/            # Shared helpers
```

## Theme

The site follows the OS color scheme preference by default (`prefers-color-scheme`). Users can override it with the toggle in the header. No flash on load — the theme is applied synchronously in the `<head>` before first paint.

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Type-check and build to `./dist` |
| `npm run preview` | Preview the production build locally |

## License

MIT
