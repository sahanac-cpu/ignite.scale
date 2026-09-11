# Ignite Scale

Marketing site for **Ignite Scale** — a 24/7 speed-to-lead and SEO company.

## Positioning

The product is **24/7 Speed-to-Lead + SEO**. Two things, both core:

> Ignite Scale's speed-to-lead system works 24/7, calling every valid new enquiry within three
> minutes, including after hours. It manages first contact, qualification, booking or handoff
> and CRM logging, with SEO optimisation on priority pages.

The five-step system: **Capture, Respond, Qualify, Book, Optimise.**

**SEO is core, not an add-on.** Any copy framing it as optional is out of date.

**What is in scope, and what is not.** The system configures measurement — Meta Pixel, key
events, UTM tracking and retargeting audiences. It does **not** sell ad management. No SEO
surface should mention Google Ads, paid social or paid media management as a service.

Pricing (publishable, from the client's brochure — use these figures only):

| Package | Setup | Monthly |
| --- | --- | --- |
| Single Location | £1,950 | £975 |
| Multi-Location (up to 3) | £2,650 | £1,250 |

GBP is the billing currency, not a target market. The site states **no geographic target**: no
UAE, Dubai, UK, London, geo meta, `addressCountry`, or `PostalAddress`. An Organization schema
with no address is correct here — the previous "Registered in London, UK" was fabricated and has
been removed, not relocated.

Primary CTA: **"Book a Speed-to-Lead System Audit"**. Contact: admin@ignite-scale.com,
+971 56 321 0551. The site carries no testimonials, star ratings or client-result figures.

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
  `/pricing` carries the real `offers` figures, emitted as Offer JSON-LD by the prerender script.
- `scripts/build-sitemap.mjs` / `scripts/build-prerender.mjs` — run automatically around
  `npm run build`. Organisation JSON-LD in the prerender script must stay in sync with
  `src/components/SEOMeta.jsx`.
- Blog posts are auto-discovered from Markdown in `content/blog/`.

Locale is derived from the URL prefix (`/ar` → Arabic) — see `src/i18n/locale.js`.
