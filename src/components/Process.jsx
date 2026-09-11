import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import AuroraLayer from './AuroraLayer'
import { useT } from '../i18n/locale'

function getSteps(t) {
  return [
    {
      num: '01',
      title: t('Capture', 'الالتقاط'),
      desc: t(
        'Forms, message sources and every other approved enquiry route feed one CRM, so nothing arrives somewhere nobody is watching. Each lead is tagged with the source that produced it the moment it lands.',
        'النماذج وقنوات الرسائل وكل مسار استفسار معتمد تصل إلى نظام CRM واحد، فلا يصل أي عميل محتمل إلى مكان لا يراقبه أحد. يُوسم كل عميل بمصدره لحظة وصوله.'
      ),
      detail: t('One CRM · Every source · Source tagging', 'CRM واحد · كل المصادر · وسم المصدر'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M3 6h16M3 11h16M3 16h9" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      num: '02',
      title: t('Respond', 'الاستجابة'),
      desc: t(
        'The system calls every valid new enquiry within three minutes, 24 hours a day — including nights, weekends and public holidays. No enquiry waits until the morning shift.',
        'يتصل النظام بكل استفسار جديد صالح خلال ثلاث دقائق، على مدار الساعة — بما في ذلك الليالي وعطلات نهاية الأسبوع والأعياد. لا ينتظر أي استفسار حتى دوام الصباح.'
      ),
      detail: t('3 minutes · 24/7 · After hours covered', '٣ دقائق · على مدار الساعة · تغطية خارج الدوام'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="7.5" stroke="#C9A96E" strokeWidth="1.5"/>
          <path d="M11 7v4.5l3 2" stroke="#D8BD8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      num: '03',
      title: t('Qualify', 'التأهيل'),
      desc: t(
        'Your approved script guides the first conversation: the questions you want asked, asked the same way every time, with every answer recorded against the lead in the CRM.',
        'يوجّه النص المعتمد من قبلك المحادثة الأولى: الأسئلة التي تريد طرحها، بالطريقة نفسها في كل مرة، مع تسجيل كل إجابة في ملف العميل داخل CRM.'
      ),
      detail: t('Approved script · Consistent questions · Answers logged', 'نص معتمد · أسئلة موحّدة · إجابات مسجّلة'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="4" y="3" width="14" height="16" rx="2" stroke="#C9A96E" strokeWidth="1.5"/>
          <path d="M8 8h6M8 12h6M8 16h3" stroke="#D8BD8A" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      num: '04',
      title: t('Book', 'الحجز'),
      desc: t(
        'Qualified prospects are booked straight into the calendar or handed to the right next step with full context, then kept warm by one permission-based follow-up sequence.',
        'يُحجز المؤهلون مباشرة في التقويم أو يُسلّمون إلى الخطوة التالية الصحيحة بكامل السياق، ثم تتابعهم سلسلة متابعة واحدة قائمة على الإذن.'
      ),
      detail: t('Calendar booking · Warm handoff · 7-day follow-up', 'حجز في التقويم · تسليم بكامل السياق · متابعة ٧ أيام'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="3" y="5" width="16" height="14" rx="2" stroke="#C9A96E" strokeWidth="1.5"/>
          <path d="M7 3v4M15 3v4M7 13l2.5 2.5L15 10" stroke="#D8BD8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      num: '05',
      title: t('Optimise', 'التحسين'),
      desc: t(
        'Calls, outcomes, source data and search performance stay visible on one dashboard. Monthly management covers call-flow QA, script and workflow changes, and SEO review of the included pages.',
        'تبقى المكالمات والنتائج وبيانات المصدر وأداء البحث ظاهرة على لوحة واحدة. تشمل الإدارة الشهرية مراجعة جودة مسار المكالمات وتعديل النصوص ومسارات العمل ومراجعة تحسين البحث للصفحات المشمولة.'
      ),
      detail: t('Dashboard · Call-flow QA · SEO review', 'لوحة متابعة · مراجعة المكالمات · مراجعة تحسين البحث'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M3 17l5-7 4 3 3-5 4 9" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="18" cy="5" r="2.5" stroke="#D8BD8A" strokeWidth="1.5"/>
        </svg>
      ),
    },
  ]
}

export default function Process() {
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, margin: '-60px' })
  const lineRef = useRef(null)
  const lineInView = useInView(lineRef, { once: true, margin: '-80px' })
  const [locale, t] = useT()
  const steps = getSteps(t)

  return (
    <section id="process" style={{ position: 'relative', overflow: 'hidden', background: '#03050F' }}>
      <AuroraLayer variant="process" />
      <div className="section-pad max-w-7xl mx-auto" style={{ position: 'relative', zIndex: 1 }}>
      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <div className="flex items-center gap-4 mb-5">
          <span className="w-8 h-px bg-accent" />
          <span className="text-accent text-[10px] font-medium tracking-[0.4em] uppercase">{t('How We Work', 'كيف نعمل')}</span>
        </div>
        <h2
          className="font-display text-white leading-none tracking-tight"
          style={{ fontSize: 'clamp(44px, 7vw, 90px)' }}
        >
          {t('SPEED TO LEAD.', 'سرعة الاستجابة.')}
          <br />
          <span className="gradient-text">{t('SAVE HOURS. 24/7.', 'وفّر الساعات. على مدار الساعة.')}</span>
        </h2>
      </motion.div>

      {/* Steps */}
      <div className="relative" ref={lineRef}>
        {/* Animated connecting line */}
        <motion.div
          className="absolute left-[23px] top-8 bottom-8 w-px hidden md:block"
          style={{
            background: 'linear-gradient(to bottom, rgba(160,130,80,0.7) 0%, rgba(160,130,80,0.2) 70%, transparent 100%)',
            transformOrigin: 'top',
          }}
          initial={{ scaleY: 0 }}
          animate={lineInView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        />

        <div className="space-y-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="flex gap-6 md:gap-10 items-start"
            >
              {/* Step indicator */}
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full border border-accent/30 bg-accent/5 flex items-center justify-center z-10 relative">
                  {s.icon}
                </div>
              </div>

              {/* Content */}
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="glass gradient-border rounded-sm p-7 flex-1 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-[10px] text-accent tracking-[0.3em] uppercase font-medium">{s.num}</span>
                    <h3 className="text-lg font-semibold text-white mt-1">{s.title}</h3>
                  </div>
                  <span className="font-display text-5xl text-white/[0.04] tracking-widest group-hover:text-white/[0.07] transition-colors hidden md:block">
                    {s.num}
                  </span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="text-[10px] tracking-[0.2em] uppercase text-accent/60">{s.detail}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 text-center"
      >
        <a href="#booking" className="btn-primary inline-block">
          {t('Book a Speed-to-Lead System Audit', 'احجز تدقيق نظام سرعة الاستجابة')}
        </a>
        <p className="text-white/35 text-sm leading-relaxed font-body mt-5 mx-auto" style={{ maxWidth: '52ch' }}>
          {t(
            'We will map the current process, identify the response gaps and confirm the right implementation scope.',
            'سنرسم خريطة العملية الحالية ونحدد فجوات الاستجابة ونؤكد نطاق التنفيذ المناسب.'
          )}
        </p>
      </motion.div>
      </div>
    </section>
  )
}
