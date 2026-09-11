/* Per-route head-templating prerender (EN + AR).
   For each route, generates dist/<route>/index.html AND dist/ar/<route>/index.html
   with locale-specific <head>: title, description, canonical, JSON-LD, dir, lang.
   Body stays the same SPA bundle that hydrates and reads locale from URL. */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { SITE, allLocaleRoutes } from './seo-routes.mjs'

const DIST = resolve('dist')
const SHELL_PATH = join(DIST, 'index.html')

if (!existsSync(SHELL_PATH)) {
  console.error(`✗ dist/index.html missing — run vite build first`)
  process.exit(1)
}

const shell = readFileSync(SHELL_PATH, 'utf8')

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function jsonScript(id, payload) {
  return `<script type="application/ld+json" data-schema="${id}">${JSON.stringify(payload)}</script>`
}

/* Canonical entity: ProfessionalService with no geographic restriction or targeting.
   One identity everywhere — 24/7 speed-to-lead plus SEO on priority pages. GBP pricing is
   a currency, not a target market, so no address or addressCountry is asserted.
   Must stay in sync with src/components/SEOMeta.jsx. */
function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE}#org`,
    name: 'Ignite Scale',
    alternateName: ['ignite-scale', 'ignite.scale', 'ignite-scale.com', 'IgniteScale'],
    description: "Ignite Scale's speed-to-lead system works 24/7, calling every valid new enquiry within three minutes, including after hours. It manages first contact, qualification, booking or handoff and CRM logging, with SEO optimisation on priority pages.",
    url: SITE,
    logo: `${SITE}/logo.svg`,
    image: `${SITE}/og-image.jpg`,
    telephone: '+971563210551',
    email: 'admin@ignite-scale.com',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+971563210551',
      email: 'admin@ignite-scale.com',
      availableLanguage: ['en', 'ar'],
    },
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    knowsAbout: [
      'Speed to lead',
      '24/7 lead response',
      'Three-minute callback',
      'Search engine optimisation',
      'SEO for priority pages',
      'Lead qualification',
      'Appointment booking',
      'CRM logging',
      'Conversion tracking and attribution setup',
    ],
    priceRange: '£975-£2650',
    currenciesAccepted: 'GBP',
    /* Service catalogue tells Google what categories to rank us under. The offer is two
       things: 24/7 speed-to-lead response and SEO on priority pages. We configure
       measurement (Meta Pixel, key events, UTM tracking, retargeting audiences); we do
       not manage ad spend, so no advertising service appears here. */
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '24/7 Speed-to-Lead + SEO',
      itemListElement: [
        { '@type': 'OfferCatalogItem', name: '24/7 Speed-to-Lead Response' },
        { '@type': 'OfferCatalogItem', name: 'Three-Minute Callback on Every Valid Enquiry' },
        { '@type': 'OfferCatalogItem', name: 'SEO Optimisation on Priority Pages' },
        { '@type': 'OfferCatalogItem', name: 'Lead Qualification & Booking' },
        { '@type': 'OfferCatalogItem', name: 'CRM Logging & Handoff' },
        { '@type': 'OfferCatalogItem', name: 'Tracking & Attribution Setup' },
      ],
    },
    /* Lead response runs around the clock — this reflects the 24/7 speed-to-lead commitment. */
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00', closes: '23:59',
    }],
    /* sameAs collects every authoritative profile we have. Google uses these to
       confirm the brand is real and consolidate identity across platforms. */
    sameAs: [
      'https://www.linkedin.com/company/119244218',
    ],
  }
}

/* Dedicated WebSite schema strengthens Google's brand-extraction algorithm — improves
   the bolded title that appears in SERP. Also enables sitelinks search box. */
function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}#website`,
    name: 'Ignite Scale',
    alternateName: ['ignite-scale', 'ignite-scale.com'],
    url: SITE,
    publisher: { '@id': `${SITE}#org` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE}/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  }
}

function webpageJsonLd(route, canonical, locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: route.title,
    description: route.description,
    url: canonical,
    image: `${SITE}/og-image.jpg`,
    inLanguage: locale === 'ar' ? 'ar' : 'en',
    isPartOf: { '@type': 'WebSite', name: 'Ignite Scale', alternateName: 'ignite-scale', url: SITE },
  }
}

function breadcrumbJsonLd(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: b.url.startsWith('http') ? b.url : `${SITE}${b.url}`,
    })),
  }
}

function articleJsonLd(route, canonical, locale) {
  const a = route.article
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.headline || route.title,
    description: route.description,
    image: `${SITE}/og-image.jpg`,
    inLanguage: locale === 'ar' ? 'ar' : 'en',
    author: { '@type': 'Organization', name: 'Ignite Scale', url: SITE },
    publisher: {
      '@type': 'Organization',
      name: 'Ignite Scale',
      logo: { '@type': 'ImageObject', url: `${SITE}/logo.svg` },
    },
    datePublished: a.datePublished,
    dateModified: a.dateModified || a.datePublished,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  }
}

function serviceJsonLd(route, canonical) {
  const s = route.service
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: canonical,
    provider: { '@type': 'Organization', name: 'Ignite Scale', url: SITE, '@id': `${SITE}#org` },
    areaServed: { '@type': 'Place', name: 'Worldwide' },
  }
}

/* Priced packages, from the client's own brochure. Only these figures are publishable:
   Single Location  £1,950 setup + £975/month
   Multi-Location (up to 3)  £2,650 setup + £1,250/month
   Emitted as a Service with an OfferCatalog of Offers, each carrying two
   UnitPriceSpecifications — a one-off setup fee and a recurring monthly fee. */
function offerCatalogJsonLd(route, canonical) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: '24/7 Speed-to-Lead + SEO',
    serviceType: 'Speed-to-Lead Response and SEO',
    description: route.description,
    url: canonical,
    provider: { '@id': `${SITE}#org` },
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Speed-to-Lead System packages',
      itemListElement: route.offers.map((o) => ({
        '@type': 'Offer',
        name: o.name,
        description: o.description,
        category: 'Speed-to-Lead System',
        priceCurrency: 'GBP',
        availability: 'https://schema.org/InStock',
        priceSpecification: [
          {
            '@type': 'UnitPriceSpecification',
            name: 'Setup',
            price: o.setup,
            priceCurrency: 'GBP',
            valueAddedTaxIncluded: false,
          },
          {
            '@type': 'UnitPriceSpecification',
            name: 'Monthly',
            price: o.monthly,
            priceCurrency: 'GBP',
            valueAddedTaxIncluded: false,
            referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
            billingDuration: 1,
            billingIncrement: 1,
            unitCode: 'MON',
          },
        ],
      })),
    },
  }
}

/* The five-step system, used wherever a process is described. */
function processJsonLd(route) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How the 24/7 speed-to-lead system works',
    step: ['Capture', 'Respond', 'Qualify', 'Book', 'Optimise'].map((name, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name,
      text: route.processSteps[name],
    })),
  }
}

function faqJsonLd(route) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: route.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

function howToJsonLd(route) {
  const h = route.howTo
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: h.name,
    totalTime: h.totalTime,
    step: h.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  }
}

function renderHead(route) {
  const locale = route.locale
  const enUrl = route.path === '/' ? `${SITE}/` : `${SITE}${route.path}`
  const arUrl = route.path === '/' ? `${SITE}/ar` : `${SITE}/ar${route.path}`
  const canonical = locale === 'ar' ? arUrl : enUrl
  const ogType = route.article ? 'article' : 'website'
  const ogLocale = locale === 'ar' ? 'ar' : 'en_US'
  const ogLocaleAlt = locale === 'ar' ? 'en_US' : 'ar'

  const scripts = []
  scripts.push(jsonScript('organization', organizationJsonLd()))
  scripts.push(jsonScript('website', websiteJsonLd()))
  scripts.push(jsonScript('webpage', webpageJsonLd(route, canonical, locale)))
  if (route.breadcrumbs && route.breadcrumbs.length > 1) {
    scripts.push(jsonScript('breadcrumb', breadcrumbJsonLd(route.breadcrumbs)))
  }
  if (route.article) {
    scripts.push(jsonScript('article', articleJsonLd(route, canonical, locale)))
  }
  if (route.service) {
    scripts.push(jsonScript('service', serviceJsonLd(route, canonical)))
  }
  if (route.howTo) {
    scripts.push(jsonScript('howto', howToJsonLd(route)))
  }
  if (route.offers && route.offers.length) {
    scripts.push(jsonScript('offers', offerCatalogJsonLd(route, canonical)))
  }
  if (route.processSteps) {
    scripts.push(jsonScript('process', processJsonLd(route)))
  }
  if (route.faqs && route.faqs.length) {
    scripts.push(jsonScript('faq', faqJsonLd(route)))
  }

  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<meta name="author" content="Ignite Scale" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `<link rel="alternate" hreflang="ar" href="${arUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="Ignite Scale" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:image" content="${SITE}/og-image.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Ignite Scale, client acquisition systems with 24/7 speed-to-lead" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${ogLocaleAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@ignitescale" />`,
    `<meta name="twitter:creator" content="@ignitescale" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${SITE}/og-image.jpg" />`,
    ...scripts,
  ].join('\n    ')
}

function generate(route) {
  const newHead = renderHead(route)
  const locale = route.locale

  let html = shell

  /* Swap the <html lang=...> and add dir if Arabic. */
  if (locale === 'ar') {
    html = html.replace(/<html lang="en">/, '<html lang="ar" dir="rtl">')
  }

  const preconnectIdx = html.indexOf('<link rel="preconnect"')
  const titleIdx = html.indexOf('<title>')
  if (titleIdx < 0 || preconnectIdx < 0 || preconnectIdx < titleIdx) {
    throw new Error('Could not locate head block boundaries')
  }
  html = html.slice(0, titleIdx) + newHead + '\n\n    ' + html.slice(preconnectIdx)

  /* Output path:
     EN  /                                  → dist/index.html
     EN  /services                          → dist/services/index.html
     AR  /ar                                → dist/ar/index.html
     AR  /ar/services                       → dist/ar/services/index.html */
  const outDir = route.urlPath === '/' ? DIST : join(DIST, route.urlPath.replace(/^\//, ''))
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), html)
  console.log(`✓ ${route.urlPath}  →  ${outDir.replace(DIST + '/', '')}/index.html`)
}

const routes = allLocaleRoutes()
console.log(`Prerendering ${routes.length} routes (EN + AR)…`)
for (const r of routes) generate(r)
console.log(`✓ Done`)
