import { useEffect } from 'react'

const SITE = 'https://ignite-scale.com'
const BRAND = 'Ignite Scale'
const PHONE = '+442079460958'
const EMAIL = 'admin@ignite-scale.com'

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    for (const [k, v] of Object.entries(attrs.create)) el.setAttribute(k, v)
    document.head.appendChild(el)
  }
  el.setAttribute(attrs.contentAttr || 'content', attrs.value)
}

function upsertLink(rel, href, extra = {}) {
  let el = document.head.querySelector(`link[rel="${rel}"]${extra.hreflang ? `[hreflang="${extra.hreflang}"]` : ''}`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (extra.hreflang) el.setAttribute('hreflang', extra.hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(key, payload) {
  let el = document.head.querySelector(`script[data-schema="${key}"]`)
  if (!el) {
    el = document.createElement('script')
    el.setAttribute('type', 'application/ld+json')
    el.setAttribute('data-schema', key)
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(payload)
}

function removeJsonLd(key) {
  const el = document.head.querySelector(`script[data-schema="${key}"]`)
  if (el) el.remove()
}

export default function SEOMeta({
  title,
  description,
  canonical,
  ogImage = `${SITE}/og-image.jpg`,
  author = BRAND,
  locale = 'en',
  breadcrumbs,
  article,
  service,
  faqs,
}) {
  useEffect(() => {
    const absCanonical = canonical || SITE
    const isAr = absCanonical === `${SITE}/ar` || absCanonical.startsWith(`${SITE}/ar/`)
    const enCanonical = isAr ? (absCanonical.replace(`${SITE}/ar`, SITE) || SITE) : absCanonical
    const arCanonical = isAr ? absCanonical : (enCanonical === SITE ? `${SITE}/ar` : enCanonical.replace(SITE, `${SITE}/ar`))

    document.title = title

    document.documentElement.setAttribute('lang', locale === 'ar' ? 'ar' : 'en')
    document.documentElement.setAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr')

    upsertMeta('meta[name="description"]', { create: { name: 'description' }, value: description })
    upsertMeta('meta[name="author"]', { create: { name: 'author' }, value: author })
    upsertMeta('meta[name="robots"]', { create: { name: 'robots' }, value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' })

    upsertLink('canonical', absCanonical)
    upsertLink('alternate', enCanonical, { hreflang: 'en' })
    upsertLink('alternate', arCanonical, { hreflang: 'ar' })
    upsertLink('alternate', enCanonical, { hreflang: 'x-default' })

    upsertMeta('meta[property="og:type"]', { create: { property: 'og:type' }, value: article ? 'article' : 'website' })
    upsertMeta('meta[property="og:site_name"]', { create: { property: 'og:site_name' }, value: BRAND })
    upsertMeta('meta[property="og:title"]', { create: { property: 'og:title' }, value: title })
    upsertMeta('meta[property="og:description"]', { create: { property: 'og:description' }, value: description })
    upsertMeta('meta[property="og:url"]', { create: { property: 'og:url' }, value: absCanonical })
    upsertMeta('meta[property="og:image"]', { create: { property: 'og:image' }, value: ogImage })
    upsertMeta('meta[property="og:image:width"]', { create: { property: 'og:image:width' }, value: '1200' })
    upsertMeta('meta[property="og:image:height"]', { create: { property: 'og:image:height' }, value: '630' })
    upsertMeta('meta[property="og:locale"]', { create: { property: 'og:locale' }, value: locale === 'ar' ? 'ar_AE' : 'en_US' })

    upsertMeta('meta[name="twitter:card"]', { create: { name: 'twitter:card' }, value: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { create: { name: 'twitter:title' }, value: title })
    upsertMeta('meta[name="twitter:description"]', { create: { name: 'twitter:description' }, value: description })
    upsertMeta('meta[name="twitter:image"]', { create: { name: 'twitter:image' }, value: ogImage })

    upsertJsonLd('organization', {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE}#org`,
      name: BRAND,
      alternateName: ['ignite-scale', 'ignite.scale', 'ignite-scale.com', 'IgniteScale'],
      description: 'UK-founded client acquisition systems company working with service businesses across many industries and geographies. We build the lead generation, lead routing, conversion tracking and 24/7 follow-up infrastructure that turns demand into booked appointments and reportable revenue — every lead contacted within three minutes. SEO is available as an optional add-on layer.',
      url: SITE,
      logo: `${SITE}/logo.svg`,
      image: `${SITE}/og-image.jpg`,
      telephone: PHONE,
      email: EMAIL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'London',
        addressCountry: 'GB',
      },
      areaServed: { '@type': 'Place', name: 'Worldwide' },
      knowsAbout: [
        'Client acquisition systems',
        'Lead generation',
        'Lead routing',
        'Speed to lead',
        '24/7 lead response',
        'Follow-up automation',
        'Conversion tracking',
        'Revenue attribution',
        'SEO (optional add-on)',
      ],
      priceRange: '££££',
      currenciesAccepted: 'GBP',
      /* Lead response runs around the clock — the opening hours reflect the 24/7 speed-to-lead commitment. */
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      }],
      sameAs: [
        'https://www.linkedin.com/company/119244218',
      ],
    })

    upsertJsonLd('webpage', {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url: absCanonical,
      image: ogImage,
      inLanguage: locale === 'ar' ? 'ar' : 'en',
      isPartOf: { '@type': 'WebSite', name: BRAND, url: SITE },
    })

    if (breadcrumbs && breadcrumbs.length) {
      upsertJsonLd('breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: b.url.startsWith('http') ? b.url : `${SITE}${b.url}`,
        })),
      })
    } else {
      removeJsonLd('breadcrumb')
    }

    if (article) {
      upsertJsonLd('article', {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.headline || title,
        description,
        image: ogImage,
        author: { '@type': 'Organization', name: BRAND, url: SITE },
        publisher: {
          '@type': 'Organization',
          name: BRAND,
          logo: { '@type': 'ImageObject', url: `${SITE}/logo.svg` },
        },
        datePublished: article.datePublished,
        dateModified: article.dateModified || article.datePublished,
        mainEntityOfPage: { '@type': 'WebPage', '@id': absCanonical },
      })
    } else {
      removeJsonLd('article')
    }

    if (service) {
      upsertJsonLd('service', {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        serviceType: service.serviceType || service.name,
        description: service.description || description,
        provider: { '@id': `${SITE}#org` },
        areaServed: { '@type': 'Place', name: 'Worldwide' },
        url: absCanonical,
      })
    } else {
      removeJsonLd('service')
    }

    if (faqs && faqs.length) {
      upsertJsonLd('faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })
    } else {
      removeJsonLd('faq')
    }
  }, [title, description, canonical, ogImage, author, locale, JSON.stringify(breadcrumbs), JSON.stringify(article), JSON.stringify(service), JSON.stringify(faqs)])

  return null
}
