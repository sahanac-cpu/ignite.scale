# Ignite Scale

Marketing site for **Ignite Scale** — a client acquisition systems company.

## Positioning

Ignite Scale builds **client acquisition systems** for growing service businesses across many
industries and geographies (clinics, real estate, home services, business setup, immigration,
private education, premium services, B2B consulting — examples, not a closed list).

The product is the **system**, not a channel:

- **24/7 speed-to-lead — the headline feature.** Every lead, on every channel, at any hour, is
  contacted within **three minutes**. Nights, weekends and holidays included.
- **Lead capture and routing** — one CRM pipeline for every source, tagged and routed on arrival.
- **Demand generation** — paid ads and outbound are *inputs that feed the system*, not the offer.
- **Conversion tracking and revenue attribution** — measured in cost per booked appointment.
- **SEO is an optional add-on layer** — an additional acquisition and optimisation layer, never
  the primary service.

The site does not claim landing-page or web-design services, is not positioned around any single
city or country, and carries no testimonials, star ratings or client-result figures.

## Stack

React 19 + Vite 8 + Tailwind 3, React Router 7, Framer Motion. Deployed on Vercel.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # prebuild: sitemap → vite build → postbuild: per-route prerender
npm run preview  # serve the production build
npm run lint
```

## Routing and SEO

- `src/App.jsx` — router. `ROUTE_DEFS` are static pages, `REDIRECTS` are retired URLs
  (the geo-targeted keyword pages retired in the repositioning all 301 here and in `vercel.json`).
- `src/lib/growthPages.js` — data-driven service hubs (`/services/*`) and industry pages
  (`/industries/*`). The same data renders the React pages and feeds prerender + sitemap.
- `scripts/seo-routes.mjs` — single source of truth for per-route metadata (EN + AR).
- `scripts/build-sitemap.mjs` / `scripts/build-prerender.mjs` — run automatically around
  `npm run build`. Organisation JSON-LD in the prerender script must stay in sync with
  `src/components/SEOMeta.jsx`.
- Blog posts are auto-discovered from Markdown in `content/blog/`.

Locale is derived from the URL prefix (`/ar` → Arabic) — see `src/i18n/locale.js`.
