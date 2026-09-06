/* Single source of truth for the growth-page architecture:
   service hubs, competitive commercial keyword pages, and industry pages.
   Pure data — imported by GrowthPage.jsx (render) AND scripts/seo-routes.mjs (prerender + sitemap).

   Shape:
   {
     path, group ('service'|'keyword'|'industry'),
     kicker, title (meta title), description (meta), h1,
     answer  — 40–60 word extractive block rendered under the H1 (AEO),
     sections: [{ h, ps: [paragraphs], bullets?: [strings], bulletsTitle? }],
     faqs: [{ q, a }]  — rendered visibly + FAQPage schema,
     related: [{ label, to }],
     service: { name, serviceType, description }  — Service schema,
     cta? — override CTA headline
   }
*/

export const AUDIT_PATH = '/audit'

export const GROWTH_PAGES = [
  /* ─────────────────────────── SERVICE HUBS ─────────────────────────── */
  {
    path: '/services/client-acquisition-systems',
    group: 'service',
    kicker: 'Flagship system',
    title: 'Client Acquisition Systems — 24/7 Lead Response | Ignite Scale',
    description: 'The full client acquisition system: lead generation, lead routing, 24/7 follow-up within three minutes, conversion tracking and revenue attribution — with SEO available as an optional add-on layer.',
    h1: 'The Full Client Acquisition System: Demand, Conversion, Follow-Up, Measurement',
    answer: 'A client acquisition system is the connected infrastructure — demand generation, lead capture, lead routing, 24/7 follow-up and attribution — that turns enquiries into booked, tracked revenue. Ignite Scale designs, installs and runs these systems for high-value service businesses across many industries, and every lead is contacted within three minutes, around the clock.',
    sections: [
      {
        h: 'Why campaigns fail and systems don’t',
        ps: [
          'Most growing businesses don’t have a traffic problem. They have a system problem. Ads generate enquiries that sit unanswered for hours. SEO drives visitors to pages that don’t convert. Leads live in WhatsApp threads on someone’s personal phone, and nobody can say which unit of spend produced which booked appointment.',
          'Agencies keep selling more traffic into that leaking bucket, because traffic is what they’re paid to deliver. We’re paid to deliver something else: a system where every layer is connected and every result is traceable.',
        ],
      },
      {
        h: 'The five connected layers',
        ps: ['Remove any layer and the others underperform. That is why we do not sell channels — we install systems.'],
        bulletsTitle: 'What we install',
        bullets: [
          'Demand — paid channels are one input feeding the system, alongside referral, organic and outbound sources',
          'Capture — a CRM pipeline that collects every lead from every source: forms, WhatsApp, calls, ad lead forms',
          'Routing — every enquiry is qualified and routed to the right person or sequence the moment it lands',
          'Follow-up — 24/7 response: every lead is contacted within three minutes, then followed up for weeks',
          'Measurement — revenue attribution that traces every booked appointment back to the source that produced it',
        ],
      },
      {
        h: 'What you own',
        ps: [
          'Everything. Ad accounts stay in your name with us added as a partner. Ad spend bills directly to your card. The CRM, the automations and the data are your property. If we ever part ways, the system keeps working — that is the difference between infrastructure and a retainer.',
        ],
      },
      {
        h: 'Installed in 90 days',
        ps: [
          'Week 0 is the Client Acquisition Audit. Weeks 1–2 build foundations: tracking, CRM pipeline, lead routing and the 24/7 three-minute follow-up layer. Weeks 3–6 switch demand on. Weeks 7–12 optimise against one number: cost per booked appointment.',
        ],
      },
    ],
    faqs: [
      { q: 'How is a client acquisition system different from hiring an agency?', a: 'An agency retainer buys activity — posts, campaigns, reports. A client acquisition system is installed infrastructure: connected demand, lead capture, routing, 24/7 follow-up and attribution that you own, measured in booked appointments and attributed revenue.' },
      { q: 'How long does installation take?', a: 'The core system — tracking, CRM, lead routing and the 24/7 three-minute follow-up layer — is live within 30 days. Full installation and optimisation runs 90 days.' },
      { q: 'What is the three-minute rule?', a: 'Every new lead, on every channel, at any hour, receives a first response within three minutes. Response speed is the single largest lever on booking rate, so we treat it as the system’s headline commitment rather than a nice-to-have.' },
      { q: 'Is SEO included?', a: 'SEO is an optional add-on layer, not the core product. Where organic search is a meaningful source for your market, we add it as an additional acquisition and optimisation layer on top of the system.' },
      { q: 'Why do you scope after the audit?', a: 'Because the right build depends on your industry, offer, CRM maturity, follow-up capacity and current demand. We explain the required stages after the audit rather than publishing generic packages.' },
      { q: 'Do we own the system?', a: 'Yes. Ad accounts, CRM, automations and data all remain your property. We build in your accounts, not ours.' },
      { q: 'Why do you charge in GBP?', a: 'Ignite Scale is a UK-founded company delivering UK-standard strategy, contracts and reporting to growing businesses. GBP pricing reflects that standard — clients evaluate the investment on cost per booked appointment, not currency.' },
    ],
    related: [
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
      { label: 'CRM Funnel Systems', to: '/services/crm-funnels' },
      { label: 'Reporting & Revenue Attribution', to: '/services/reporting-attribution' },
      { label: 'Engagement Stages', to: '/investment' },
    ],
    service: { name: 'Client Acquisition Systems', serviceType: 'Marketing Systems Consulting', description: 'Design, installation and operation of client acquisition systems: lead generation, lead routing, 24/7 three-minute follow-up, conversion tracking and revenue attribution. Optional SEO add-on layer.' },
  },
  {
    path: '/services/seo',
    group: 'service',
    kicker: 'Optional add-on',
    title: 'SEO — Optional Acquisition & Optimisation Add-On | Ignite Scale',
    description: 'SEO as an optional add-on layer on top of the client acquisition system: commercial keyword strategy, technical fixes, AI-search optimisation and CRM-connected tracking. Measured in enquiries, not rankings.',
    h1: 'SEO: An Optional Additional Acquisition and Optimisation Layer',
    answer: 'SEO is an optional add-on to the Ignite Scale client acquisition system, never the primary service. Where organic search is a real source of demand for your market, we add it as an extra acquisition and optimisation layer: commercial keyword mapping, technical fixes and CRM-connected tracking, with every organic enquiry answered by the same 24/7 three-minute follow-up rule.',
    sections: [
      {
        h: 'The problem with SEO as it is usually sold',
        ps: [
          'Most SEO  is sold as a ranking report. Positions go up, traffic charts look healthy, and revenue doesn’t move — because nobody connected search visibility to enquiries, bookings and sales. Rankings are a means. Booked appointments are the end.',
        ],
      },
      {
        h: 'How we build it',
        ps: ['Our SEO program is engineered backwards from revenue.'],
        bullets: [
          'Commercial keyword mapping — we target the searches buyers make when they are ready to enquire, not vanity head terms',
          'Technical foundation — Core Web Vitals, clean architecture, schema markup, breadcrumbs and internal linking',
          'Conversion-first pages — every ranking page carries an offer, proof and a booking path',
          'Local visibility — Google Business Profile optimisation and local citations where a genuine presence exists',
          'AI-search optimisation (AEO) — extraction-ready answers, FAQ schema and definitions built to be cited by Google AI Overviews, ChatGPT and Gemini',
          'CRM-connected tracking — organic enquiries land in your pipeline tagged by source, so SEO reports in revenue',
        ],
      },
      {
        h: 'Timeline, honestly',
        ps: [
          'Lower-competition terms move in 3–4 months. Competitive competitive commercial keywords take 6–12 months. That is the truth of the channel — which is why our systems pair SEO with paid acquisition to cover the gap while organic compounds.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does SEO take to work ?', a: 'Meaningful movement typically appears in 3–4 months for lower-competition terms and 6–12 months for competitive competitive commercial keywords. Paid acquisition covers the gap while SEO compounds.' },
      { q: 'How do you measure SEO revenue?', a: 'Organic enquiries are captured in your CRM tagged by entry page and query theme, then followed through to booked appointments and closed revenue. SEO reports in pipeline, not positions.' },
      { q: 'Do you optimise for AI search like ChatGPT and Google AI Overviews?', a: 'Yes. Every key page carries extraction-ready answer blocks, FAQ schema and citation-ready definitions designed to be quoted by AI search engines — where a growing share of buyers now start.' },
      { q: 'Do you do Arabic SEO?', a: 'Our core programs are English-first, where most commercial search value for premium services sits. Arabic content is added where the data justifies it.' },
    ],
    related: [
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
      { label: 'Reporting & Revenue Attribution', to: '/services/reporting-attribution' },
    ],
    service: { name: 'SEO (Optional Add-On Layer)', serviceType: 'Search Engine Optimization', description: 'Optional add-on acquisition and optimisation layer: technical, on-page, local and AI-search optimisation with CRM-connected attribution.' },
  },
  {
    path: '/services/crm-funnels',
    group: 'service',
    kicker: 'CRM infrastructure',
    title: 'CRM Funnel Systems — Lead-to-Revenue Pipelines | Ignite Scale',
    description: 'CRM funnels that stop paid leads going to waste: one pipeline for every lead source, automated follow-up, booking integration and revenue reporting. Built for growing businesses.',
    h1: 'CRM Funnels: The System That Stops Paid Leads Going to Waste',
    answer: 'A CRM funnel connects every paid lead to follow-up, booking, and revenue reporting. Ignite Scale builds CRM funnels for growing businesses that capture leads from forms, WhatsApp, calls and ad lead forms into one pipeline — with automation that responds in seconds and reporting that shows what each lead is worth.',
    sections: [
      {
        h: 'You are paying for leads twice',
        ps: [
          'Once to generate them. Once in the revenue you lose when they are ignored. In audit after audit of service businesses we find the same pattern: enquiries answered hours late, WhatsApp conversations that die after one message, no-shows never rescheduled, and no record of any of it.',
        ],
      },
      {
        h: 'What we build',
        ps: [],
        bullets: [
          'Pipeline design — stages that mirror how your business actually sells, from new enquiry to closed revenue',
          'Lead routing — every source (website forms, Meta and Google lead forms, WhatsApp, calls) lands in one place, tagged by origin',
          'Speed-to-lead automation — instant WhatsApp and email response the moment an enquiry arrives',
          'Booking integration — calendar links, reminders and no-show recovery sequences',
          'Dashboards — spend, leads, appointments and revenue on one screen',
          'Team training — your staff adopt the pipeline, or the system fails; we train until it sticks',
        ],
      },
      {
        h: 'Metrics we hold ourselves to',
        ps: [
          'Speed-to-lead under five minutes (usually under one). Lead-to-appointment rate. Show rate. Pipeline value by source. If a number is not improving, you will hear it from us first — with the fix.',
        ],
      },
    ],
    faqs: [
      { q: 'What is a CRM funnel?', a: 'A CRM funnel is a pipeline that captures every lead from every source, triggers automated follow-up by WhatsApp and email, books appointments, and reports which campaigns produced revenue.' },
      { q: 'Which CRM do you use?', a: 'We implement on proven platforms suited to service businesses and integrate with what you already have. The pipeline, automations and data are configured in your account and remain yours.' },
      { q: 'Can it connect to Meta and Google lead forms?', a: 'Yes. Ad-platform lead forms sync into the pipeline in real time, trigger instant follow-up, and send conversion data back to the ad platforms to improve lead quality.' },
      { q: 'What if my team won’t use it?', a: 'Adoption is part of the build. We design stages around how your team already works, train them directly, and keep dashboards simple enough that managers actually check them.' },
    ],
    related: [
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
      { label: 'WhatsApp Follow-Up Automation', to: '/services/speed-to-lead' },
      { label: 'Reporting & Revenue Attribution', to: '/services/reporting-attribution' },
    ],
    service: { name: 'CRM Funnel Systems', serviceType: 'CRM Implementation and Marketing Automation', description: 'CRM pipeline design, lead routing, follow-up automation, booking integration and revenue dashboards.' },
  },
  {
    path: '/services/speed-to-lead',
    group: 'service',
    kicker: 'Headline feature',
    title: '24/7 Speed-to-Lead — Every Lead Contacted in 3 Minutes | Ignite Scale',
    description: 'The three-minute rule: every lead, on every channel, at any hour, is contacted within three minutes. Qualification, booking links, reminders, no-show recovery and human handoff — running 24/7.',
    h1: '24/7 Speed-to-Lead: Every Lead Contacted Within Three Minutes',
    answer: 'Speed-to-lead is the headline feature of the Ignite Scale system: every new lead is contacted within three minutes, 24 hours a day, seven days a week — by WhatsApp, SMS, email or call, whichever channel the lead used. The sequence qualifies the enquiry, sends a booking link, issues reminders and recovers no-shows, then hands to a human the moment one is needed. The fastest responder wins the booking.',
    sections: [
      {
        h: 'Why three minutes, and why around the clock',
        ps: [
          'Buyers enquire with several businesses at once, and they rarely wait. The business that answers first, with something useful, usually gets the appointment. Most businesses answer in hours — and many never answer outside office hours at all, which is exactly when a large share of enquiries arrive.',
          'So the system is held to one commitment you can check: every lead contacted within three minutes, 24/7, weekends and holidays included.',
        ],
      },
      {
        h: 'The sequence we install',
        ps: [],
        bullets: [
          'Three-minute first response — a useful first reply within three minutes, 24/7, weekends and holidays included',
          'Qualification — 2–3 structured questions that separate serious buyers from browsers',
          'Booking — calendar link sent in-thread the moment a lead qualifies',
          'Reminders — appointment confirmations and reminders that measurably lift show rates',
          'No-show recovery — polite, persistent rescheduling sequences that recover missed appointments',
          'Human handoff — clear rules for when a conversation moves from automation to your team, with full context',
        ],
      },
      {
        h: 'Done properly',
        ps: [
          'We build on the WhatsApp Business API with proper opt-in, template approval and compliance — not grey-market tools that get numbers banned. Every conversation is logged in your CRM against the lead, so nothing lives on a personal phone ever again.',
        ],
      },
    ],
    faqs: [
      { q: 'Does the automated first response feel robotic to leads?', a: 'Not when designed well. The first replies are useful — acknowledgement, a relevant question, a booking link — and a human takes over the moment the conversation needs one. Speed reads as service, not spam.' },
      { q: 'Is automated WhatsApp messaging compliant?', a: 'We build on the official WhatsApp Business API with explicit opt-in and approved message templates. That protects your number and your brand.' },
      { q: 'Does it work with our existing number?', a: 'Yes — we migrate or register your business number on the Business API so customers see the brand they already know.' },
      { q: 'What results should we expect?', a: 'The reliable effects are a far faster first response (minutes instead of hours), higher lead-to-appointment conversion, and higher show rates from reminder and recovery sequences. We baseline your numbers in the audit before promising anything.' },
      { q: 'What happens to a lead that arrives at 3am?', a: 'It is contacted within three minutes, like any other. The automated layer covers every hour; your team picks the conversation up with full context when they are next on shift.' },
    ],
    related: [
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
      { label: 'CRM Funnel Systems', to: '/services/crm-funnels' },
      { label: 'Medical Clinics', to: '/industries/medical-clinics' },
    ],
    service: { name: '24/7 Speed-to-Lead Response', serviceType: 'Lead Response and Follow-Up Automation', description: 'Round-the-clock lead response held to a three-minute rule: instant qualification, booking, reminders, no-show recovery and human handoff.' },
  },
  {
    path: '/services/google-ads',
    group: 'service',
    kicker: 'Paid search',
    title: 'Google Ads for High-Intent Leads | Ignite Scale',
    description: 'Google Ads for high-intent searches: intent-tiered keywords, disciplined negatives, message-matched destinations and CRM-fed offline conversions. Measured in cost per booked appointment.',
    h1: 'Google Ads for High-Intent Searches — Not Wasted Clicks',
    answer: 'Ignite Scale runs Google Ads for growing businesses against one metric: cost per booked appointment. Intent-tiered keywords capture buyers who are ready to enquire, disciplined negative keywords cut waste, and CRM-fed offline conversions teach Google to find leads that actually book — not just click.',
    sections: [
      {
        h: 'clicks are expensive. Waste is optional.',
        ps: [
          'Premium competitive niches carry some of the highest CPCs in the region — which makes discipline the whole game. Broad match on a homepage with no negative keyword list is how budgets die. Every campaign we run pairs tightly-themed ad groups with the page on your site that answers that exact search, and a negative list that grows weekly.',
        ],
      },
      {
        h: 'The build',
        ps: [],
        bullets: [
          'Intent-tiered keyword strategy — “ready now” terms funded first, research terms only when the economics work',
          'Message-matched destinations — each ad group points at the page on your site that answers that exact search',
          'Offline conversion imports — your CRM tells Google which clicks became booked appointments, so the algorithm optimises for revenue, not form-fills',
          'Call and WhatsApp tracking — buyers often skip forms entirely; we track those paths too',
          'Weekly negative keyword mining and search-term review',
          'Transparent reporting — spend, leads, appointments and CPBA, in your account, visible any time',
        ],
      },
    ],
    faqs: [
      { q: 'How do you size Google Ads spend?', a: 'We size media after the audit based on competition, expected conversion rate, sales capacity and how quickly the business needs statistically useful data. Spend is billed directly to your own ad accounts.' },
      { q: 'Why is cost per lead the wrong metric?', a: 'Because a cheap lead that never answers the phone is worthless. Cost per booked appointment counts what acquisition actually delivers, and our CRM integration makes it measurable.' },
      { q: 'Do you work in our ad account or yours?', a: 'Yours, always. You keep the account, the history and the data; we operate as a partner with admin access.' },
    ],
    related: [
      { label: 'Google Ads', to: '/services/google-ads' },
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
      { label: 'Reporting & Revenue Attribution', to: '/services/reporting-attribution' },
    ],
    service: { name: 'Google Ads Management', serviceType: 'Pay Per Click Advertising', description: 'High-intent Google Ads for growing businesses with CRM-fed offline conversions and CPBA reporting.' },
  },
  {
    path: '/services/reporting-attribution',
    group: 'service',
    kicker: 'Measurement',
    title: 'Marketing Reporting & Revenue Attribution | Ignite Scale',
    description: 'Revenue attribution for growing businesses: trace every booked appointment back to the campaign and pound that produced it. One dashboard for spend, leads, appointments and revenue.',
    h1: 'Revenue Attribution: Know Exactly Which Pound Produced Which Appointment',
    answer: 'Revenue attribution traces each booked appointment back to the campaign that produced it. Ignite Scale connects your ad platforms, website, WhatsApp and CRM into one reporting chain — source to lead to appointment to revenue — so marketing decisions are made on money, not vanity metrics.',
    sections: [
      {
        h: 'If you can’t trace it, you can’t manage it',
        ps: [
          'Most growing businesses judge marketing on screenshots: reach, clicks, cost per lead. None of those numbers say whether the month made money. The chain that matters is source → lead → appointment → show → revenue, and it breaks the moment any link goes untracked.',
        ],
      },
      {
        h: 'What we connect',
        ps: [],
        bullets: [
          'Pixel and server-side tracking on every page and form, with UTMs preserved end-to-end',
          'WhatsApp and call attribution — the enquiry paths buyers actually use',
          'CRM stage tracking — every lead carries its source through the pipeline to revenue',
          'Offline conversion sync back to Google and Meta, so the platforms optimise for bookings',
          'One dashboard — spend, leads, appointments, show rate, CPBA and attributed revenue',
        ],
      },
      {
        h: 'What we report when things aren’t working',
        ps: [
          'The truth, early. If a channel is underperforming you will see it on the same dashboard we do, with our diagnosis and the fix — or the recommendation to switch it off. Honest reporting is cheaper than a wasted quarter.',
        ],
      },
    ],
    faqs: [
      { q: 'What is cost per booked appointment?', a: 'Cost per booked appointment (CPBA) is total acquisition spend divided by appointments actually booked. It is a truer performance measure than cost per lead, which ignores follow-up and lead quality.' },
      { q: 'Can you attribute WhatsApp enquiries?', a: 'Yes. Tagged WhatsApp links and Business API integration let us tie WhatsApp conversations back to the ad, page or search that started them.' },
      { q: 'How often do we get reports?', a: 'The dashboard is live, always. We add a monthly written review: what worked, what didn’t, and what changes next month.' },
    ],
    related: [
      { label: 'CRM Funnel Systems', to: '/services/crm-funnels' },
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
      { label: 'Google Ads', to: '/services/google-ads' },
    ],
    service: { name: 'Reporting & Revenue Attribution', serviceType: 'Marketing Analytics', description: 'End-to-end attribution: tracking, CRM stage reporting, offline conversion sync and live revenue dashboards.' },
  },

  /* ─────────────────────────── INDUSTRY PAGES ─────────────────────────── */
  {
    path: '/industries/aesthetic-clinics',
    group: 'industry',
    kicker: 'Industry',
    title: 'Aesthetic Clinic Marketing & Patient Acquisition | Ignite Scale',
    description: 'Patient acquisition systems for aesthetic clinics: treatment campaigns, qualification funnels, deposit-secured bookings, WhatsApp follow-up and per-treatment revenue reporting.',
    h1: 'Patient Acquisition Systems for Aesthetic Clinics ',
    answer: 'Ignite Scale builds patient acquisition systems for aesthetic clinics: treatment-specific campaigns, qualification funnels that filter price-shoppers, deposit-secured consultation bookings, and WhatsApp follow-up that answers every enquiry in seconds — measured in cost per booked consultation, by treatment.',
    sections: [
      {
        h: 'What aesthetic clinic owners tell us',
        ps: ['The pattern across clinics is remarkably consistent:'],
        bullets: [
          'Instagram engagement is high; booked consultations don’t follow',
          'DMs and WhatsApp enquiries are answered hours late, by whoever is free',
          'Enquirers are price-shoppers comparing against discount clinics',
          'No-show rates quietly destroy calendar economics',
          'Compliance rules make the team afraid to market at all',
          'Nobody can say what a booked consultation costs by treatment',
        ],
      },
      {
        h: 'The system we install',
        ps: [
          'Demand: Meta campaigns for elective, visual treatments plus Google for active treatment searches. Conversion: a treatment-level enquiry path with pricing frames and proof. Follow-up: 24/7 response within three minutes that qualifies seriousness and takes a deposit-secured booking. Protection: reminders, no-show recovery, and review automation after every visit.',
          'Everything reports to one number per treatment: cost per booked consultation — and behind it, revenue per campaign.',
        ],
      },
    ],
    faqs: [
      { q: 'How do you compete with discount clinics?', a: 'You don’t — you position out of their market. Qualification funnels, premium framing and deposit bookings repel bargain-hunters and select for patients choosing on outcome and trust, where your margins live.' },
      { q: 'What lifts no-show rates fastest?', a: 'Deposits at booking plus automated reminder and recovery sequences. Together they routinely move show rates dramatically within the first month.' },
      { q: 'Is this compliant with healthcare advertising rules?', a: 'Yes — creative and claims are built within the rules and signed off by your clinical team before launch.' },
    ],
    related: [
      { label: 'Aesthetic Clinics', to: '/industries/aesthetic-clinics' },
      { label: 'Medical Clinics', to: '/industries/medical-clinics' },
      { label: 'WhatsApp Automation', to: '/services/speed-to-lead' },
    ],
    service: { name: 'Aesthetic Clinic Patient Acquisition', serviceType: 'Healthcare Marketing', description: 'Acquisition systems for aesthetic clinics: campaigns, qualification, booking, follow-up, attribution.' },
    cta: 'Book a Clinic Acquisition Audit',
  },
  {
    path: '/industries/dental-clinics',
    group: 'industry',
    kicker: 'Industry',
    title: 'Dental Clinic Marketing & Patient Acquisition | Ignite Scale',
    description: 'Acquisition systems for dental clinics: high-value treatment campaigns (implants, veneers, Invisalign), finance-framed pages, WhatsApp booking and recall automation.',
    h1: 'Patient Acquisition Systems for Dental Clinics',
    answer: 'dental clinics grow fastest on high-value treatments — implants, veneers, Invisalign — where patients search with intent and decide on trust and financing. Ignite Scale builds treatment-level campaigns, finance-framed enquiry paths, instant booking and recall automation, tracked to booked chairs.',
    sections: [
      {
        h: 'The high-value treatment opportunity',
        ps: [
          'Routine dentistry fills schedules; high-value treatments build clinics. An implant case is worth many multiples of a cleaning, the patient journey starts with a Google search, and the deciding factors — credibility, clarity, financing — are all buildable assets. Most dental marketing ignores this and advertises the brand generically. We build per-treatment economics instead.',
        ],
      },
      {
        h: 'What the dental system includes',
        ps: [],
        bullets: [
          'Google Ads on treatment and emergency searches with call and WhatsApp tracking',
          'Treatment pages with monthly-payment framing — financing clarity routinely outconverts price-hiding',
          'Instant WhatsApp response and booking, including out-of-hours emergency enquiries',
          'Insurance vs high-value qualification routing, so coordinators focus where value is',
          'Recall and reactivation automation across your existing patient base',
          'Per-treatment cost per booked chair and revenue attribution',
        ],
      },
    ],
    faqs: [
      { q: 'What is the fastest win for a dental clinic?', a: 'Usually reactivation — automated recall across your existing patient base costs almost nothing and fills chairs within weeks — followed by emergency-search campaigns with instant response.' },
      { q: 'How should we present implant pricing?', a: 'Transparently framed: ranges, what determines the final figure, and monthly payment options. Hiding pricing generates unqualified enquiries and wastes coordinator time.' },
      { q: 'Do you work with multi-branch clinics?', a: 'Yes — per-branch tracking, routing and reporting so each location’s economics stand on their own.' },
    ],
    related: [
      { label: 'Dental Clinics', to: '/industries/dental-clinics' },
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
      { label: 'Google Ads', to: '/services/google-ads' },
    ],
    service: { name: 'Dental Clinic Patient Acquisition', serviceType: 'Healthcare Marketing', description: 'High-value treatment acquisition systems for dental clinics.' },
    cta: 'Book a Clinic Acquisition Audit',
  },
  {
    path: '/industries/medical-clinics',
    group: 'industry',
    kicker: 'Industry',
    title: 'Medical Clinic Marketing & Patient Acquisition | Ignite Scale',
    description: 'Acquisition systems for medical clinics: grow self-pay, high-value service lines with compliant campaigns, department-level attribution and WhatsApp booking flows.',
    h1: 'Patient Acquisition Systems for Medical Clinics',
    answer: 'For medical clinics, the growth lever is self-pay and high-value service lines — dermatology, physiotherapy, diagnostics, specialist consultations. Ignite Scale builds compliant, department-level acquisition: search campaigns per service line, WhatsApp booking flows and attribution that shows each department’s cost per booked patient.',
    sections: [
      {
        h: 'The multi-department attribution problem',
        ps: [
          'A medical centre marketing itself as one brand cannot see which departments its budget actually feeds. Dermatology may be printing money while the same spend on general practice barely covers itself. Department-level campaigns, pages and tracking turn marketing from a shared cost into a set of accountable P&Ls.',
        ],
      },
      {
        h: 'The medical clinic build',
        ps: [],
        bullets: [
          'Service-line campaigns — each revenue-driving department gets its own funnel and economics',
          'Compliant content and claims, signed off by your medical director',
          'WhatsApp and call booking flows with insurance/self-pay qualification',
          'Reminders and recovery protecting specialist calendars',
          'Department-level dashboards: spend, enquiries, booked patients, attended, revenue',
        ],
      },
    ],
    faqs: [
      { q: 'Can you market regulated medical services ?', a: 'Yes — within healthcare advertising rules, with claims and creative signed off by your clinical leadership before launch.' },
      { q: 'How do you handle insurance-mix patients?', a: 'Qualification in the booking flow identifies insurance vs self-pay early and routes each to the correct path, keeping specialist calendars weighted toward the service lines you want to grow.' },
      { q: 'Which service lines respond best?', a: 'Self-pay lines with active search demand — dermatology, physio, dental, diagnostics, IV therapy and specialist consultations typically lead. The audit maps demand per department.' },
    ],
    related: [
      { label: 'Medical Clinics', to: '/industries/medical-clinics' },
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
      { label: 'Reporting & Attribution', to: '/services/reporting-attribution' },
    ],
    service: { name: 'Medical Clinic Patient Acquisition', serviceType: 'Healthcare Marketing', description: 'Department-level acquisition systems for medical clinics and centres.' },
    cta: 'Book a Clinic Acquisition Audit',
  },
  {
    path: '/industries/real-estate',
    group: 'industry',
    kicker: 'Industry',
    title: 'Real Estate Lead Generation Systems | Ignite Scale',
    description: 'Qualified buyer and investor acquisition for real estate: owned lead flow, WhatsApp qualification, agent routing with SLAs and nurture across long buying cycles.',
    h1: 'Qualified Buyer & Investor Acquisition for Real Estate',
    answer: 'real estate firms win by owning their lead flow: project-specific funnels, instant WhatsApp qualification of budget and timeline, agent routing with response SLAs, and nurture across 6–18 month buying cycles. Ignite Scale builds that infrastructure so brokerages and developers stop depending on portals.',
    sections: [
      {
        h: 'The problems every brokerage recognises',
        ps: [],
        bullets: [
          'Portal dependence — rented leads, shared with competitors, gone the day you stop paying',
          'International “leads” that never answer and were never qualified',
          'Agents cherry-picking hot leads while the database rots',
          'No speed-to-lead standard — enquiries answered when convenient',
          'Zero nurture across buying cycles that run months or years',
          'No attribution from campaign to viewing to transaction',
        ],
      },
      {
        h: 'The owned-acquisition alternative',
        ps: [
          'Campaigns per project and buyer segment feed a dedicated enquiry path for each proposition. Automated follow-up qualifies budget, timeline, residency and financing within three minutes — at any hour, in any time zone. Scored leads route to agents under visible SLAs; everything else enters structured nurture. Managers finally see the whole pipeline, and the database becomes an appreciating asset.',
        ],
      },
    ],
    faqs: [
      { q: 'Does this work for off-plan launches?', a: 'Especially well — launch funnels with project-specific pages, EOI flows and instant qualification are where owned acquisition beats portals most decisively.' },
      { q: 'How do you stop agents ignoring system leads?', a: 'Structurally: SLAs visible to managers, automated follow-up that works leads regardless of agent attention, and routing rules that reward responsiveness.' },
      { q: 'Can you target international investors?', a: 'Yes — geo-targeted campaigns in key investor markets with time-zone-aware automated response and qualification.' },
    ],
    related: [
      { label: 'Real Estate', to: '/industries/real-estate' },
      { label: 'Google Ads', to: '/services/google-ads' },
      { label: 'CRM Funnel Systems', to: '/services/crm-funnels' },
    ],
    service: { name: 'Real Estate Acquisition Systems', serviceType: 'Real Estate Marketing', description: 'Owned lead generation and nurture systems for brokerages and developers.' },
  },
  {
    path: '/industries/business-setup',
    group: 'industry',
    kicker: 'Industry',
    title: 'Lead Generation for Business Setup Consultants | Ignite Scale',
    description: 'Client acquisition systems for business setup consultants: high-intent search, calculator funnels, 24/7 international follow-up and proposal-to-close tracking.',
    h1: 'Client Acquisition Systems for Business Setup Consultants',
    answer: 'Business setup is a comparison market: buyers collect quotes from five firms and choose on speed and clarity. Ignite Scale builds acquisition systems for setup consultants — high-intent search campaigns, cost-calculator funnels, 24/7 automated response for international founders, and follow-up that tracks every proposal to outcome.',
    sections: [
      {
        h: 'Why setup firms lose deals they paid for',
        ps: [
          'The lead cost is brutal and the follow-up is casual — that mismatch defines the industry. A founder comparing freezone options at midnight in Berlin enquires with five firms; four respond the next afternoon with a generic PDF. The firm that responds in seconds, asks intelligent qualification questions and books a consultation while the founder is still at their desk wins disproportionately.',
        ],
      },
      {
        h: 'The system for setup consultants',
        ps: [],
        bullets: [
          'Google Ads on high-intent terms with aggressive negative discipline',
          'Cost-calculator and freezone-comparison funnels capturing earlier-stage research demand',
          'Instant automated response and qualification, 24/7 across time zones',
          'Consultation booking with time-zone-aware slots',
          'Proposal tracking and structured follow-up to close — most deals are won in touches 3–8',
          'Revenue attribution by campaign and service line (mainland, freezone, visas, renewals)',
        ],
      },
    ],
    faqs: [
      { q: 'How do we differentiate when every firm sells the same licences?', a: 'On the buying experience: response speed, clarity of guidance, transparent pricing and credible expertise. The system manufactures the first three; your consultants supply the fourth.' },
      { q: 'What about renewals and upsells?', a: 'The CRM tracks every client’s renewal dates and visa events, with automated outreach — recurring revenue most firms leave to memory.' },
      { q: 'Do calculator funnels produce real buyers?', a: 'Yes, earlier-stage ones — which is the point. Captured and nurtured before they enter comparison mode, they close at strong rates with less price pressure.' },
    ],
    related: [
      { label: 'Business Setup', to: '/industries/business-setup' },
      { label: 'Google Ads', to: '/services/google-ads' },
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
    ],
    service: { name: 'Business Setup Client Acquisition', serviceType: 'Lead Generation', description: 'Acquisition systems for business setup and company formation consultants.' },
  },
  {
    path: '/industries/immigration-consultants',
    group: 'industry',
    kicker: 'Industry',
    title: 'Immigration Consultant Marketing & Lead Generation | Ignite Scale',
    description: 'Qualification-first acquisition for immigration consultants: eligibility-checker funnels, scored pipelines and trust-building follow-up that filters serious applicants.',
    h1: 'Client Acquisition for Immigration Consultants ',
    answer: 'Immigration consulting suffers a double problem: a trust deficit in the niche and floods of unqualified enquiries. Ignite Scale builds qualification-first funnels for immigration consultants — eligibility-checker lead magnets, scored CRM pipelines and credibility-led follow-up that filters serious applicants from browsers.',
    sections: [
      {
        h: 'The niche’s twin problems',
        ps: [
          'First, trust: applicants have been burned by overpromising operators, so scepticism is the default. Second, qualification: visa enquiries arrive in volume, but most enquirers are ineligible, unfunded or years from acting. Marketing that ignores either problem produces expensive noise.',
        ],
      },
      {
        h: 'Qualification-first acquisition',
        ps: [],
        bullets: [
          'Eligibility-checker funnels — applicants self-assess before they ever reach a consultant',
          'Scored pipelines — funding, eligibility signals and timeline determine routing and priority',
          'Credibility-led follow-up — process transparency, honest timelines and verifiable credentials instead of promises',
          'Automated document-collection flows once an applicant engages',
          'Per-programme attribution: which campaigns produce paid retainers, not just enquiries',
        ],
      },
    ],
    faqs: [
      { q: 'How do you market ethically in this niche?', a: 'No guaranteed-outcome claims, transparent eligibility criteria and honest timelines. It filters out fantasy-shoppers and builds exactly the trust serious applicants are looking for — ethics and conversion align here.' },
      { q: 'Can you reduce time wasted on ineligible enquiries?', a: 'Substantially — the eligibility checker plus qualification sequence means consultants speak mostly with funded, plausible applicants.' },
      { q: 'Which visa programmes should we advertise?', a: 'The ones where your economics and success rates are strongest; the audit maps search demand per programme against your margins.' },
    ],
    related: [
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
      { label: 'CRM Funnel Systems', to: '/services/crm-funnels' },
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
    ],
    service: { name: 'Immigration Consultant Acquisition', serviceType: 'Lead Generation', description: 'Qualification-first acquisition systems for immigration consultants.' },
  },
  {
    path: '/industries/luxury-services',
    group: 'industry',
    kicker: 'Industry',
    title: 'Home & Premium Services — High-Precision Client Acquisition | Ignite Scale',
    description: 'Client acquisition for home and premium service businesses: precision targeting of high-value demand, a clean enquiry path, and 24/7 follow-up that contacts every job enquiry within three minutes.',
    h1: 'Client Acquisition for Home and Premium Service Businesses',
    answer: 'Home and premium services — from field service and home improvement to concierge, interiors and bespoke experiences — win on responsiveness as much as on price. Ignite Scale builds precision acquisition for them: high-intent demand capture, a clean enquiry path, and follow-up that contacts every enquiry within three minutes, 24/7, including the evenings and weekends when most job enquiries actually arrive.',
    sections: [
      {
        h: 'Why responsiveness decides these jobs',
        ps: [
          'Mass-market funnel tactics repel high-value buyers. Countdown timers, aggressive retargeting and hard-sell sequences signal exactly the wrong thing. But the opposite error is worse: relying purely on referrals and word of mouth leaves demand uncaptured — because buyers search for “emergency plumber near me” or “private chef near me” at 11pm, and whoever answers first gets the job.',
        ],
      },
      {
        h: 'The high-precision acquisition approach',
        ps: [],
        bullets: [
          'High-intent search capture — small volumes, exceptional values, disciplined spend',
          'Landing experiences that match the service’s standard — restrained, fast, flawless on mobile',
          'Concierge-grade follow-up: prompt, personal, human-led with automation invisible behind it',
          'Discretion by design — private enquiry paths and careful data handling',
          'Referral systematisation — the channel that already works, made deliberate instead of accidental',
        ],
      },
    ],
    faqs: [
      { q: 'Does automation belong in a premium service at all?', a: 'Behind the curtain, yes: instant internal alerts, prepared context for the human responder, and follow-through that never forgets. The client experiences responsiveness, not robots.' },
      { q: 'How do you measure success at low volumes?', a: 'Per-enquiry economics: enquiry quality, consultation rate and closed value. At premium price points, a handful of won clients justifies the entire system.' },
      { q: 'Can you keep our marketing discreet?', a: 'Yes — precision targeting over mass visibility, private enquiry flows, and no client names used anywhere without written consent.' },
    ],
    related: [
      { label: 'Google Ads', to: '/services/google-ads' },
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
    ],
    service: { name: 'Home & Premium Services Acquisition', serviceType: 'Client Acquisition Systems', description: 'Precision acquisition systems for home and premium service businesses, with 24/7 three-minute lead response.' },
  },
  {
    path: '/industries/private-education',
    group: 'industry',
    kicker: 'Industry',
    title: 'Private Education & Tutoring Marketing — Enrolment Systems | Ignite Scale',
    description: 'Enrolment acquisition for private education: seasonal campaigns, open-day and assessment funnels, parent nurture sequences and show-rate protection.',
    h1: 'Enrolment Acquisition Systems for Private Education & Tutoring',
    answer: 'Education enrolment  is seasonal, parent-driven and trust-heavy. Ignite Scale builds enrolment systems for schools, nurseries and tutoring centres: campaigns timed to the academic calendar, open-day and assessment booking funnels, and parent nurture sequences that protect show rates through long decision cycles.',
    sections: [
      {
        h: 'The enrolment funnel is a parent-decision funnel',
        ps: [
          'Parents research for months, shortlist a handful of options, attend open days and decide slowly — then everyone enrols in the same six-week windows. Marketing that ignores this rhythm wastes budget off-season and under-converts in-season. The system is built around the calendar and the decision psychology.',
        ],
      },
      {
        h: 'What we build for education providers',
        ps: [],
        bullets: [
          'Seasonal campaign architecture — demand capture scaled to enrolment windows, nurture in between',
          'Open-day, tour and assessment booking funnels with instant WhatsApp confirmation',
          'Parent nurture sequences — curriculum answers, fees clarity, outcomes proof — timed to the decision cycle',
          'Show-rate protection: reminders and recovery for tours and assessments',
          'Sibling and referral automation across your existing parent base',
          'Per-campaign cost per enrolment attribution',
        ],
      },
    ],
    faqs: [
      { q: 'When should education campaigns start?', a: 'Demand capture should be strongest 3–4 months before each enrolment window, with nurture running year-round. Starting when competitors do is starting late.' },
      { q: 'How do you handle fees questions?', a: 'Directly — transparent fee frames in the funnel qualify families early and save your admissions team from unqualified tours.' },
      { q: 'Does this work for tutoring centres too?', a: 'Yes — shorter cycles, faster decisions, same mechanics: assessment booking funnels, instant response and parent follow-up sequences.' },
    ],
    related: [
      { label: 'CRM Funnel Systems', to: '/services/crm-funnels' },
      { label: 'Google Ads', to: '/services/google-ads' },
      { label: 'WhatsApp Automation', to: '/services/speed-to-lead' },
    ],
    service: { name: 'Private Education Enrolment Systems', serviceType: 'Education Marketing', description: 'Enrolment acquisition systems for schools, nurseries and tutoring centres.' },
  },
  {
    path: '/industries/b2b-consultants',
    group: 'industry',
    kicker: 'Industry',
    title: 'B2B Consultant Lead Generation — Pipeline Beyond the Founder | Ignite Scale',
    description: 'Predictable pipeline for B2B consultancies: diagnostic-call offers, authority content, LinkedIn and search demand capture, and CRM-staged pipeline visibility.',
    h1: 'A Predictable B2B Pipeline That Doesn’t Depend on the Founder’s Network',
    answer: 'Most B2B consultancies run on the founder’s network — which caps growth at the founder’s calendar. Ignite Scale builds owned pipeline: a diagnostic-call offer that converts, authority content that earns trust, LinkedIn and search demand capture, and a CRM-staged pipeline the whole firm can see and work.',
    sections: [
      {
        h: 'The founder-bottleneck pattern',
        ps: [
          'Revenue tracks the founder’s relationships and speaking calendar. When the founder sells, the pipeline fills; when they deliver, it empties. There is no system a new hire could operate, no visibility into what is coming, and no asset being built. That is a job with staff, not a firm.',
        ],
      },
      {
        h: 'The B2B pipeline build',
        ps: [],
        bullets: [
          'A diagnostic-call offer — specific, valuable and bookable, replacing “let’s grab a coffee”',
          'Authority content that codifies the founder’s expertise into an asset others can distribute',
          'LinkedIn demand capture — founder-voice content plus structured outreach, without the spam',
          'Search capture on the problems your buyers Google before they know who solves them',
          'CRM-staged pipeline: every opportunity visible, aged, and owned by someone',
          'Win/loss attribution so business development budget follows evidence',
        ],
      },
    ],
    faqs: [
      { q: 'Does cold outreach still work for B2B?', a: 'Personalised, research-backed outreach to tight lists works; volume spam does not. We build outreach as one channel inside the system, warmed by content and measured to meetings held.' },
      { q: 'What does a good B2B diagnostic offer look like?', a: 'Specific scope, tangible artefact, honest time commitment — “a 45-minute pricing-model review with a written gap summary” books far better than “a free consultation”.' },
      { q: 'How long until the pipeline is predictable?', a: 'Expect the first system-sourced meetings within weeks and statistically useful pipeline rhythm in one to two quarters, depending on deal size and cycle.' },
    ],
    related: [
      { label: 'Client Acquisition Systems', to: '/services/client-acquisition-systems' },
      { label: '24/7 Speed-to-Lead', to: '/services/speed-to-lead' },
      { label: 'Reporting & Attribution', to: '/services/reporting-attribution' },
    ],
    service: { name: 'B2B Consultant Pipeline Systems', serviceType: 'B2B Lead Generation', description: 'Owned pipeline systems for B2B consultancies: offers, content, demand capture, CRM visibility.' },
  },
]

export function getGrowthPage(path) {
  return GROWTH_PAGES.find((p) => p.path === path)
}
