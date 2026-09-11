import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import AuroraLayer from './AuroraLayer'
import { useT } from '../i18n/locale'

function getFaqs(t) {
  return [
    {
      q: t('How fast is a new lead actually contacted?', 'ما سرعة التواصل مع العميل المحتمل الجديد؟'),
      a: t('Within three minutes, 24 hours a day, seven days a week — including nights, weekends and public holidays. That is the headline commitment of the system, measured on every enquiry rather than sampled, and reported back to you alongside lead-to-appointment and show rate.', 'خلال ثلاث دقائق، على مدار الساعة طوال أيام الأسبوع — بما في ذلك الليالي وعطلات نهاية الأسبوع والأعياد. هذا هو التزام النظام الأبرز، ويُقاس على كل استفسار لا بالعينة، ويُعرض إلى جانب معدل التحويل إلى مواعيد ومعدل الحضور.'),
    },
    {
      q: t('Is SEO part of the package?', 'هل تحسين البحث جزء من الباقة؟'),
      a: t('Yes — SEO is the second half of the product, not an add-on. Your priority pages get an audit and on-page optimisation for search visibility and enquiry conversion, and search performance is reviewed every month alongside the call data. Enquiries that arrive from organic search are answered under the same three-minute rule.', 'نعم — تحسين البحث هو النصف الثاني من المنتج وليس إضافة اختيارية. تحصل صفحاتك ذات الأولوية على تدقيق وتحسين داخلي لظهور البحث وتحويل الاستفسارات، وتُراجع نتائج البحث شهرياً إلى جانب بيانات المكالمات. وتُعامل الاستفسارات القادمة من البحث المجاني بقاعدة الثلاث دقائق نفسها.'),
    },
    {
      q: t('Which industries do you work with?', 'مع أي قطاعات تعملون؟'),
      a: t('Businesses across many industries — aesthetic, dental and medical clinics, real estate, home services, business setup, immigration consulting, private education, premium services and B2B consultancies are all examples, not a closed list. Each industry gets a different journey, offer structure and follow-up path; the system underneath is the same.', 'أنشطة في قطاعات متعددة — عيادات التجميل والأسنان والعيادات الطبية، والعقارات، والخدمات المنزلية، وتأسيس الشركات، واستشارات الهجرة، والتعليم الخاص، والخدمات المميزة، واستشارات B2B، وهي أمثلة لا قائمة مغلقة. لكل قطاع رحلة وعرض ومسار متابعة مختلف، والنظام الأساسي واحد.'),
    },
    {
      q: t('What does it cost?', 'ما التكلفة؟'),
      a: t('There is a one-time setup investment for the build and a monthly management fee from go-live, and the figures for both systems are published — the single-location system and the system for up to three locations. The audit confirms which scope fits before anything is committed.', 'هناك استثمار تركيب لمرة واحدة للبناء ورسوم إدارة شهرية من الإطلاق، وأرقام النظامين منشورة — نظام الموقع الواحد ونظام حتى ثلاثة مواقع. يحدد التدقيق النطاق المناسب قبل أي التزام.'),
    },
    {
      q: t('What happens in the Speed-to-Lead System Audit?', 'ماذا يحدث في تدقيق نظام سرعة الاستجابة؟'),
      a: t('We map the current process, identify the response gaps and confirm the right implementation scope — the enquiry routes you already have, how long a first response actually takes, and what has to be built before launch. The map is yours whether or not we work together.', 'نرسم خريطة العملية الحالية ونحدد فجوات الاستجابة ونؤكد نطاق التنفيذ المناسب — مسارات الاستفسار الموجودة لديك، والزمن الفعلي لأول رد، وما يجب بناؤه قبل الإطلاق. تبقى الخريطة لك سواء عملنا معاً أم لا.'),
    },
    {
      q: t('What are the engagement stages?', 'ما مراحل التعاون؟'),
      a: t('A one-time setup installs the system — audit, CRM pipeline, 24/7 three-minute calling, scripts, tracking and the priority-page SEO work — and monthly management from go-live keeps it monitored, optimised and reported. Quote recovery and customer reactivation are scoped later, once the core system is stable.', 'تركيب لمرة واحدة يبني النظام — تدقيق وخط أنابيب CRM واتصال خلال ثلاث دقائق على مدار الساعة ونصوص وتتبّع وتحسين الصفحات ذات الأولوية — ثم إدارة شهرية من الإطلاق تحافظ على المراقبة والتحسين والتقارير. أما استعادة عروض الأسعار وإعادة تنشيط العملاء فتُحدَّد لاحقاً بعد استقرار النظام الأساسي.'),
    },
    {
      q: t('Do we own the CRM, automations and data?', 'هل نملك CRM والأتمتة والبيانات؟'),
      a: t('Yes. The CRM, the automations, the tracking and the data stay in your ownership. We build the system in your accounts, not a black box you lose later.', 'نعم. يبقى CRM والأتمتة والتتبّع والبيانات ملكاً لك. نبني النظام داخل حساباتك وليس صندوقاً مغلقاً تخسره لاحقاً.'),
    },
    {
      q: t('Can you support Arabic-speaking audiences?', 'هل تدعمون الجمهور العربي؟'),
      a: t('Yes where the data and the offer justify it. We usually start English-first on premium commercial searches, then add Arabic pages, scripts and follow-up where they improve qualified pipeline.', 'نعم عندما تبرر البيانات والعرض ذلك. غالباً نبدأ بالإنجليزية في عمليات البحث التجارية المميزة، ثم نضيف صفحات ونصوصاً ومتابعة بالعربية حيث تحسّن جودة خط الأنابيب.'),
    },
  ]
}

function Item({ item, i }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.05 }}
      className="border-b border-white/[0.06]"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-6 py-7 text-left group"
        data-cursor="hover"
      >
        <span
          className="text-white/80 group-hover:text-white transition-colors"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(20px, 2.1vw, 28px)', letterSpacing: '-0.01em', lineHeight: 1.15 }}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 w-6 h-6 border border-white/[0.08] rounded-full flex items-center justify-center text-white/30 group-hover:border-accent/40 group-hover:text-accent transition-colors mt-0.5"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-white/45 leading-relaxed pb-7" style={{ fontSize: 15, maxWidth: '62ch' }}>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-60px' })
  const [locale, t] = useT()
  const faqs = getFaqs(t)

  useEffect(() => {
    const id = 'faq-jsonld'
    let el = document.head.querySelector(`script[data-schema="${id}"]`)
    if (!el) {
      el = document.createElement('script')
      el.setAttribute('type', 'application/ld+json')
      el.setAttribute('data-schema', id)
      document.head.appendChild(el)
    }
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
    return () => {
      const e = document.head.querySelector(`script[data-schema="${id}"]`)
      if (e) e.remove()
    }
  }, [locale, faqs])

  return (
    <section id="faq" style={{ position: 'relative', overflow: 'hidden', background: '#03050F' }}>
      <AuroraLayer variant="faq" />
      <div className="section-pad max-w-7xl mx-auto" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-accent" />
            <span className="text-accent text-[10px] font-medium tracking-[0.4em] uppercase">{t('FAQ', 'الأسئلة الشائعة')}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display text-white leading-none tracking-tight"
              style={{ fontSize: 'clamp(44px, 7vw, 90px)' }}
            >
              {t('QUESTIONS', 'أسئلة')}
              <br />
              <span className="gradient-text">{t('BEFORE THE AUDIT?', 'قبل التدقيق؟')}</span>
            </h2>
            <p className="text-white/35 text-sm leading-relaxed max-w-sm md:text-right">
              {t(
                'Everything businesses ask before installing the system: response speed, industries, what SEO covers, ownership, scope and cost.',
                'كل ما تسأل عنه الشركات قبل تركيب النظام: سرعة الاستجابة والقطاعات وما يغطيه تحسين البحث والملكية والنطاق والتكلفة.'
              )}
            </p>
          </div>
        </motion.div>

        <div className="max-w-4xl">
          {faqs.map((item, i) => (
            <Item key={item.q} item={item} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 glass gradient-border rounded-sm p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <div className="text-white font-semibold mb-1">{t('Need a specific answer?', 'تحتاج إجابة محددة؟')}</div>
            <div className="text-white/35 text-sm">{t('Use the audit form and we will review your current acquisition journey before the call.', 'استخدم نموذج التدقيق وسنراجع رحلة اكتساب العملاء الحالية قبل المكالمة.')}</div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:admin@ignite-scale.com" className="btn-ghost text-sm">
              {t('Email Us', 'راسلنا')} <span className="text-accent">→</span>
            </a>
            <a href="#booking" className="btn-primary">
              {t('Book an Audit', 'احجز تدقيقاً')}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
