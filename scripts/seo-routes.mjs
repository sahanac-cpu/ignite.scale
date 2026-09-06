/* Single source of truth for per-route SEO metadata.
   Used by build-sitemap.mjs and build-prerender.mjs.
   Every route has both English (root) and Arabic (/ar prefix) versions. */

export const SITE = 'https://ignite-scale.com'

export const ROUTES = [
  {
    path: '/',
    title: 'Client Acquisition Systems — 24/7 Speed-to-Lead | Ignite Scale',
    description: 'Ignite Scale builds client acquisition systems for businesses across many industries: lead generation, lead routing, conversion tracking and 24/7 follow-up — every lead contacted within three minutes. SEO available as an optional add-on layer.',
    title_ar: 'أنظمة اكتساب العملاء — استجابة على مدار الساعة | Ignite Scale',
    description_ar: 'تبني Ignite Scale أنظمة اكتساب عملاء لقطاعات متعددة: توليد العملاء وتوجيههم وتتبّع التحويل والمتابعة على مدار الساعة — يتم التواصل مع كل عميل خلال ثلاث دقائق. وتحسين البحث إضافة اختيارية.',
    changefreq: 'weekly', priority: 1.0,
    breadcrumbs: [{ name: 'Home', name_ar: 'الرئيسية', url: '/' }],
  },
  {
    path: '/services',
    title: 'Client Acquisition Services — Lead Response, Routing & Follow-Up | Ignite Scale',
    description: 'What we build: 24/7 speed-to-lead with a three-minute rule, lead capture and routing, demand generation, conversion tracking and revenue attribution. SEO is an optional add-on layer.',
    title_ar: 'خدمات اكتساب العملاء — الاستجابة والتوجيه والمتابعة | Ignite Scale',
    description_ar: 'ما نبنيه: استجابة على مدار الساعة بقاعدة الثلاث دقائق، والتقاط العملاء وتوجيههم، وتوليد الطلب، وتتبّع التحويل، ونسب الإيرادات. تحسين البحث إضافة اختيارية.',
    changefreq: 'monthly', priority: 0.9,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Services', name_ar: 'الخدمات', url: '/services' },
    ],
  },
  {
    path: '/services/paid-social',
    title: 'Paid Social as an Acquisition Channel | Ignite Scale',
    description: 'Paid social on Meta, TikTok and Google is one input feeding the client acquisition system — run against cost per booked appointment, with every resulting lead contacted within three minutes, 24/7.',
    title_ar: 'الإعلانات الممولة كقناة اكتساب | Ignite Scale',
    description_ar: 'الإعلانات الممولة على ميتا وتيك توك وقوقل هي أحد مدخلات نظام اكتساب العملاء — تُدار وفق تكلفة الموعد المحجوز، ويتم التواصل مع كل عميل ناتج خلال ثلاث دقائق على مدار الساعة.',
    changefreq: 'monthly', priority: 0.85,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Services', name_ar: 'الخدمات', url: '/services' },
      { name: 'Paid Social', name_ar: 'الإعلانات الممولة', url: '/services/paid-social' },
    ],
    service: {
      name: 'Paid Social as an Acquisition Channel',
      name_ar: 'الإعلانات الممولة كقناة اكتساب',
      serviceType: 'Lead Generation',
      description: 'Paid campaigns on Meta, TikTok and Google run as one demand input to the client acquisition system.',
    },
  },
  {
    path: '/services/creative',
    title: 'Creative & Messaging for Acquisition Campaigns | Ignite Scale',
    description: 'Ad creative, video and copy produced to feed the acquisition system with qualified enquiries — tested against booked appointments rather than engagement.',
    title_ar: 'الإبداع والرسائل لحملات الاكتساب | Ignite Scale',
    description_ar: 'محتوى إعلاني وفيديو ونصوص تُنتج لتغذية نظام الاكتساب باستفسارات مؤهلة — تُختبر وفق المواعيد المحجوزة لا التفاعل.',
    changefreq: 'monthly', priority: 0.85,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Services', name_ar: 'الخدمات', url: '/services' },
      { name: 'Content & Creative', name_ar: 'المحتوى الإبداعي', url: '/services/creative' },
    ],
    service: {
      name: 'Creative & Messaging Production',
      name_ar: 'إنتاج الإبداع والرسائل',
      serviceType: 'Content Production',
      description: 'Video, creative and copy produced in-house to feed acquisition campaigns.',
    },
  },
  {
    path: '/results',
    title: 'What We Measure | Ignite Scale',
    description: 'The numbers the client acquisition system is judged on: speed-to-lead against the three-minute rule, lead-to-appointment rate, show rate, cost per booked appointment and attributed revenue.',
    title_ar: 'ما الذي نقيسه | Ignite Scale',
    description_ar: 'الأرقام التي يُقاس بها نظام اكتساب العملاء: سرعة الاستجابة مقارنةً بقاعدة الثلاث دقائق، ومعدل التحويل إلى مواعيد، ومعدل الحضور، وتكلفة الموعد المحجوز، والإيراد المنسوب.',
    changefreq: 'monthly', priority: 0.8,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'What We Measure', name_ar: 'ما الذي نقيسه', url: '/results' },
    ],
  },
  {
    path: '/process',
    title: 'How We Install the Acquisition System | Ignite Scale',
    description: 'The four-step build: diagnose, install the pipeline and the 24/7 three-minute follow-up layer, switch demand on, then optimise against cost per booked appointment.',
    title_ar: 'كيف نركّب نظام الاكتساب | Ignite Scale',
    description_ar: 'البناء في أربع خطوات: التشخيص، تركيب خط الأنابيب وطبقة المتابعة خلال ثلاث دقائق على مدار الساعة، تشغيل الطلب، ثم التحسين وفق تكلفة الموعد المحجوز.',
    changefreq: 'monthly', priority: 0.7,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Process', name_ar: 'العملية', url: '/process' },
    ],
  },
  {
    path: '/audit',
    title: 'Book a Client Acquisition Audit | Ignite Scale',
    description: 'A 45-minute diagnostic of your acquisition funnel: where leads come from, how long they wait before anyone answers, where they die, and the prioritised 90-day plan to fix it.',
    title_ar: 'احجز تدقيق اكتساب العملاء | Ignite Scale',
    description_ar: 'تشخيص لمدة ٤٥ دقيقة لقمع اكتساب العملاء: من أين يأتي العملاء، وكم ينتظرون قبل أن يرد أحد، وأين يضيعون، وخطة ٩٠ يوماً لإصلاح ذلك.',
    changefreq: 'monthly', priority: 0.95,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Client Acquisition Audit', name_ar: 'تدقيق اكتساب العملاء', url: '/audit' },
    ],
  },
  {
    path: '/faq',
    title: 'Client Acquisition FAQ | Ignite Scale',
    description: 'Answers to the questions businesses ask before building a client acquisition system: how fast leads are contacted, industries, engagement stages, ownership, scope and the optional SEO layer.',
    title_ar: 'أسئلة شائعة حول اكتساب العملاء | Ignite Scale',
    description_ar: 'إجابات للأسئلة التي تُطرح قبل بناء نظام اكتساب العملاء: سرعة التواصل مع العملاء، والقطاعات، ومراحل التعاون، والملكية، والنطاق، وطبقة تحسين البحث الاختيارية.',
    changefreq: 'monthly', priority: 0.6,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'FAQ', name_ar: 'الأسئلة الشائعة', url: '/faq' },
    ],
  },
  {
    path: '/blog/meta-ads-mistakes',
    title: '5 Meta Ads Mistakes Costing You Money | Ignite Scale',
    description: 'The five most common Meta Ads mistakes, with the fixes — and why fast lead response matters more than any of them.',
    title_ar: '٥ أخطاء في إعلانات ميتا تكلّفك المال | Ignite Scale',
    description_ar: 'أكثر خمسة أخطاء شيوعاً في إعلانات ميتا وحلولها — ولماذا تبقى سرعة الرد على العميل أهم منها جميعاً.',
    changefreq: 'monthly', priority: 0.7,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Blog', name_ar: 'المدونة', url: '/blog' },
      { name: '5 Meta Ads Mistakes', name_ar: '٥ أخطاء في إعلانات ميتا', url: '/blog/meta-ads-mistakes' },
    ],
    article: {
      datePublished: '2026-03-20',
      headline: '5 Meta Ads Mistakes Costing You Money',
      headline_ar: '٥ أخطاء في إعلانات ميتا تكلّفك المال',
    },
  },
  {
    path: '/blog/tiktok-vs-instagram-ads',
    title: 'TikTok vs Instagram Ads 2026 | Channel Comparison',
    description: 'TikTok vs Instagram Ads 2026: cost, audience, conversion rates and the industries each suits — as inputs to an acquisition system, not as an end in themselves.',
    title_ar: 'إعلانات تيك توك مقابل إنستغرام ٢٠٢٦ | مقارنة القنوات',
    description_ar: 'إعلانات تيك توك مقابل إنستغرام ٢٠٢٦: التكلفة والجمهور ومعدلات التحويل والقطاعات المناسبة لكل منهما — كمدخلات لنظام اكتساب لا كغاية بذاتها.',
    changefreq: 'monthly', priority: 0.7,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Blog', name_ar: 'المدونة', url: '/blog' },
      { name: 'TikTok vs Instagram', name_ar: 'تيك توك مقابل إنستغرام', url: '/blog/tiktok-vs-instagram-ads' },
    ],
    article: {
      datePublished: '2026-05-04',
      headline: 'TikTok vs Instagram Ads 2026: Which Channel to Choose',
      headline_ar: 'إعلانات تيك توك مقابل إنستغرام ٢٠٢٦: أي قناة تختار',
    },
  },
  {
    path: '/blog/reduce-cost-per-lead',
    title: 'How to Cut Cost Per Lead | Ignite Scale',
    description: 'A step-by-step framework for reducing cost per lead: offer, targeting, message match, conversion tracking — and the response-time fix most businesses skip.',
    title_ar: 'كيف تخفض تكلفة العميل المحتمل | Ignite Scale',
    description_ar: 'إطار خطوة بخطوة لخفض تكلفة العميل المحتمل: العرض والاستهداف وتطابق الرسالة وتتبّع التحويل — وإصلاح زمن الاستجابة الذي تتجاهله معظم الأنشطة.',
    changefreq: 'monthly', priority: 0.7,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Blog', name_ar: 'المدونة', url: '/blog' },
      { name: 'Cut Cost Per Lead', name_ar: 'خفض تكلفة العميل', url: '/blog/reduce-cost-per-lead' },
    ],
    article: {
      datePublished: '2026-04-12',
      headline: 'How to Cut Your Cost Per Lead',
      headline_ar: 'كيف تخفض تكلفة العميل المحتمل',
    },
    howTo: {
      name: 'How to reduce cost per lead',
      totalTime: 'P30D',
      steps: [
        { name: 'Fix Your Response Time First', text: 'Before touching targeting or creative, measure how long a new lead waits before anyone replies. Contacting every lead within three minutes, around the clock, typically moves booked appointments further than any campaign change.' },
        { name: 'Improve Your Offer', text: 'Replace generic lead forms with a free audit, time-bound offer, or lead magnet that provides immediate value. Soft guarantees reduce friction.' },
        { name: 'Tighten Your Targeting', text: 'Layer interests, behaviours and demographics. Exclude competitor audiences. Use lookalike audiences built from your existing high-value customers.' },
        { name: 'Match Message to Destination', text: 'The page a click lands on must answer the exact promise in the ad. Strip competing calls to action and get load time below two seconds.' },
        { name: 'Set Up Conversion Tracking', text: 'Install platform pixels and server-side tracking, and feed booked appointments back from your CRM. Without accurate data, no optimisation works.' },
      ],
    },
  },
]

/* Growth architecture — service hubs and industry pages are data-driven from
   src/lib/growthPages.js (the same data renders the React pages), plus the static
   pages below. Registered here so prerender + sitemap cover them. */
import { GROWTH_PAGES } from '../src/lib/growthPages.js'

const GROUP_CRUMB = {
  service: { name: 'Services', name_ar: 'الخدمات', url: '/services' },
  industry: { name: 'Industries', name_ar: 'القطاعات', url: '/industries/aesthetic-clinics' },
}

ROUTES.push(
  ...GROWTH_PAGES.map((p) => ({
    path: p.path,
    title: p.title,
    description: p.description,
    changefreq: 'monthly',
    priority: 0.85,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      GROUP_CRUMB[p.group],
      { name: p.h1, name_ar: p.h1, url: p.path },
    ],
    service: p.service,
    faqs: p.faqs,
  })),
  {
    path: '/investment',
    title: 'Engagement Stages — How We Build Acquisition Systems | Ignite Scale',
    description: 'How Ignite Scale scopes client acquisition systems by stage: diagnostic map, foundation install (including the 24/7 three-minute follow-up layer), launch and validate, optimise and scale. Every build is scoped after the audit.',
    changefreq: 'monthly', priority: 0.85,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'Engagement Stages', name_ar: 'مراحل العمل', url: '/investment' },
    ],
  },
  {
    path: '/about',
    title: 'About Ignite Scale — Client Acquisition Systems, Built Around Speed',
    description: 'Ignite Scale is a UK-founded client acquisition systems company working with service businesses across many industries: clinics, real estate, home services, consultants and premium services. Every lead contacted within three minutes, 24/7.',
    changefreq: 'monthly', priority: 0.7,
    breadcrumbs: [
      { name: 'Home', name_ar: 'الرئيسية', url: '/' },
      { name: 'About', name_ar: 'من نحن', url: '/about' },
    ],
  },
)

/* Auto-discover Markdown blog posts in content/blog/ — each one becomes a route at /blog/<slug>.
   This means publishing a new post = drop a .md file in content/blog/. No code touching. */
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

function findBlogPosts() {
  const __dirname = dirname(fileURLToPath(import.meta.url))
  const blogDir = resolve(__dirname, '..', 'content', 'blog')
  if (!existsSync(blogDir)) return []
  return readdirSync(blogDir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = readFileSync(resolve(blogDir, file), 'utf8')
      const { data } = matter(raw)
      const slug = file.replace(/\.md$/, '')
      return {
        path: `/blog/${slug}`,
        title: `${data.title} | Ignite Scale`,
        description: data.description,
        title_ar: data.title_ar ? `${data.title_ar} | Ignite Scale` : null,
        description_ar: data.description_ar || null,
        changefreq: 'monthly',
        priority: 0.75,
        breadcrumbs: [
          { name: 'Home', name_ar: 'الرئيسية', url: '/' },
          { name: 'Blog', name_ar: 'المدونة', url: '/blog' },
          { name: data.title, name_ar: data.title_ar || data.title, url: `/blog/${slug}` },
        ],
        article: {
          datePublished: data.publishedAt,
          headline: data.title,
          headline_ar: data.title_ar || data.title,
        },
      }
    })
}

export function getAutoDiscoveredRoutes() {
  return findBlogPosts()
}

/* Builds a routes-by-locale matrix for prerender + sitemap. */
export function allLocaleRoutes() {
  const all = [...ROUTES, ...findBlogPosts()]
  const out = []
  for (const r of all) {
    out.push({ ...r, locale: 'en', urlPath: r.path })
    out.push({
      ...r,
      locale: 'ar',
      urlPath: r.path === '/' ? '/ar' : `/ar${r.path}`,
      title: r.title_ar || r.title,
      description: r.description_ar || r.description,
      breadcrumbs: (r.breadcrumbs || []).map((b) => ({
        ...b,
        name: b.name_ar || b.name,
        url: b.url === '/' ? '/ar' : `/ar${b.url}`,
      })),
      article: r.article ? {
        ...r.article,
        headline: r.article.headline_ar || r.article.headline,
      } : undefined,
    })
  }
  return out
}
