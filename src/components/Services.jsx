import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import AuroraLayer from './AuroraLayer'
import { useT } from '../i18n/locale'

function getServices(t) {
  return [
    {
      num: '01',
      title: t('24/7 Speed-to-Lead', 'الاستجابة على مدار الساعة'),
      tagline: t('Every lead · Every channel · Every hour', 'كل عميل · كل قناة · كل ساعة'),
      body: t(
        'The headline feature of the system. Every new lead is contacted within three minutes, 24 hours a day, seven days a week — by WhatsApp, SMS, email or call, whichever channel they used. The sequence qualifies the enquiry, offers a booking slot, sends reminders and recovers no-shows, then hands to a human with full context.',
        'الميزة الأبرز في النظام. يتم التواصل مع كل عميل محتمل خلال ثلاث دقائق، على مدار الساعة طوال أيام الأسبوع — عبر واتساب أو الرسائل أو البريد أو الاتصال. يؤهّل التسلسل الاستفسار ويعرض موعداً ويرسل التذكيرات ويستعيد المواعيد الفائتة، ثم يسلّم المحادثة لفريقك بكامل السياق.'
      ),
      metric: t('3 min · 24/7', '٣ دقائق · على مدار الساعة'),
      tags: [t('3-Minute Rule', 'قاعدة الثلاث دقائق'), t('Out-of-Hours Cover', 'تغطية خارج الدوام'), t('Qualification', 'التأهيل'), t('No-Show Recovery', 'استعادة المواعيد')],
    },
    {
      num: '02',
      title: t('Lead Capture & Routing', 'التقاط العملاء وتوجيههم'),
      tagline: t('One pipeline for every source', 'خط أنابيب واحد لكل المصادر'),
      body: t(
        'Every enquiry — web form, WhatsApp, phone call, referral — lands in one CRM pipeline, tagged by origin and scored. Routing rules send each lead to the right person or sequence immediately, so nothing depends on someone remembering.',
        'كل استفسار — نموذج الموقع أو واتساب أو مكالمة أو توصية — يصل إلى خط أنابيب CRM واحد، موسوماً بمصدره ومصنّفاً. قواعد التوجيه ترسل كل عميل إلى الشخص أو التسلسل الصحيح فوراً، دون الاعتماد على الذاكرة.'
      ),
      metric: t('One pipeline', 'خط أنابيب واحد'),
      tags: [t('CRM Pipeline', 'خط أنابيب CRM'), t('Lead Routing', 'توجيه العملاء'), t('Qualification', 'التأهيل'), t('Source Tagging', 'وسم المصدر')],
    },
    {
      num: '03',
      title: t('Demand Generation', 'توليد الطلب'),
      tagline: t('The channels that feed the system', 'القنوات التي تغذي النظام'),
      body: t(
        'Demand reaches the system from several directions — outbound, referral, partnerships and organic search among them. We structure the offer, the message and the enquiry path behind each of those channels, and we judge them on cost per booked appointment rather than impressions. The system, not any single channel, is what we build.',
        'يصل الطلب إلى النظام من عدة اتجاهات — التواصل الخارجي والتوصيات والشراكات والبحث المجاني. نصمّم العرض والرسالة ومسار الاستفسار خلف كل قناة، ونقيسها بتكلفة الموعد المحجوز لا الانطباعات. ما نبنيه هو النظام لا قناة واحدة.'
      ),
      metric: t('Cost per booked appointment', 'تكلفة الموعد المحجوز'),
      tags: [t('Channel Mix', 'مزيج القنوات'), t('Outbound', 'التواصل الخارجي'), t('Referral', 'التوصيات'), t('Offer Testing', 'اختبار العروض')],
    },
    {
      num: '04',
      title: t('Tracking & Revenue Attribution', 'التتبّع ونسب الإيرادات'),
      tagline: t('Source → lead → appointment → revenue', 'المصدر ← العميل ← الموعد ← الإيراد'),
      body: t(
        'Every booked appointment is traced back to the source that produced it, so channel decisions rest on revenue rather than opinion. Dashboards show response time against the three-minute rule, lead-to-appointment rate, show rate and pipeline value by source.',
        'كل موعد محجوز يُنسب إلى المصدر الذي أنتجه، لتُبنى قرارات القنوات على الإيراد لا الرأي. تعرض اللوحات زمن الاستجابة مقارنةً بقاعدة الثلاث دقائق، ومعدل التحويل إلى مواعيد، ومعدل الحضور، وقيمة خط الأنابيب حسب المصدر.'
      ),
      metric: t('Attributed revenue', 'إيراد منسوب'),
      tags: [t('Attribution', 'النسب'), t('Dashboards', 'لوحات المتابعة'), t('Offline Conversions', 'تحويلات خارج الإنترنت'), t('Reporting', 'التقارير')],
    },
    {
      num: '05',
      title: t('SEO on Priority Pages', 'تحسين البحث للصفحات ذات الأولوية'),
      tagline: t('The second half of the product', 'النصف الثاني من المنتج'),
      body: t(
        'SEO ships with the system, not beside it. Your priority pages get an audit and on-page optimisation for search visibility and enquiry conversion — five pages on the single-location system, up to ten service or location pages across multiple locations — and search performance is reviewed every month alongside the call data.',
        'يأتي تحسين البحث مع النظام لا بجانبه. تحصل صفحاتك ذات الأولوية على تدقيق وتحسين داخلي لظهور البحث وتحويل الاستفسارات — خمس صفحات في نظام الموقع الواحد، وحتى عشر صفحات خدمات أو مواقع في النظام متعدد المواقع — وتُراجع نتائج البحث شهرياً إلى جانب بيانات المكالمات.'
      ),
      metric: t('5–10 pages', '٥–١٠ صفحات'),
      tags: [t('Technical SEO', 'تحسين تقني'), t('Commercial Keywords', 'كلمات تجارية'), t('AI Search (AEO)', 'بحث الذكاء الاصطناعي'), t('Local Visibility', 'الحضور المحلي')],
    },
  ]
}

function AccordionRow({ svc, index, isOpen, onToggle }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.1 }}
      style={{
        borderBottom: '1px solid rgba(201,169,110,0.08)',
      }}
    >
      {/* Row header */}
      <button
        onClick={onToggle}
        data-cursor="hover"
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '28px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        {/* Number */}
        <span style={{
          fontSize: 11,
          letterSpacing: '0.2em',
          color: isOpen ? 'rgba(201,169,110,0.8)' : 'rgba(201,169,110,0.3)',
          fontFamily: '"DM Sans", sans-serif',
          fontWeight: 500,
          minWidth: 32,
          transition: 'color 0.3s',
        }}>
          {svc.num}
        </span>

        {/* Title */}
        <span style={{
          flex: 1,
          fontSize: 'clamp(18px, 2.2vw, 26px)',
          fontWeight: 600,
          fontFamily: '"DM Sans", sans-serif',
          color: isOpen ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.55)',
          letterSpacing: '-0.01em',
          transition: 'color 0.3s',
        }}>
          {svc.title}
        </span>

        {/* Metric pill */}
        <span style={{
          fontSize: 11,
          letterSpacing: '0.15em',
          color: 'rgba(216,189,138,0.6)',
          fontFamily: '"DM Sans", sans-serif',
          border: '1px solid rgba(201,169,110,0.15)',
          borderRadius: 999,
          padding: '5px 14px',
          display: 'none',
          whiteSpace: 'nowrap',
        }}
          className="hidden sm:inline-block"
        >
          {svc.metric}
        </span>

        {/* Expand icon */}
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 32,
            height: 32,
            borderRadius: '50%',
            border: `1px solid ${isOpen ? 'rgba(201,169,110,0.4)' : 'rgba(255,255,255,0.1)'}`,
            color: isOpen ? 'rgba(201,169,110,0.9)' : 'rgba(255,255,255,0.35)',
            fontSize: 18,
            lineHeight: 1,
            fontWeight: 300,
            flexShrink: 0,
            transition: 'border-color 0.3s, color 0.3s',
          }}
        >
          +
        </motion.span>
      </button>

      {/* Expanded body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              paddingLeft: 'clamp(0px, 3.5vw, 56px)',
              paddingBottom: 32,
              display: 'flex',
              gap: 48,
              flexWrap: 'wrap',
            }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <p style={{
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: 'rgba(255,200,170,0.5)',
                  fontFamily: '"DM Sans", sans-serif',
                  marginBottom: 16,
                }}>
                  {svc.body}
                </p>
                <span style={{
                  fontSize: 11,
                  color: 'rgba(224,199,154,0.5)',
                  fontFamily: '"DM Sans", sans-serif',
                  letterSpacing: '0.1em',
                }}>
                  {svc.tagline}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignContent: 'flex-start', paddingTop: 2 }}>
                {svc.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: 11,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'rgba(216,189,138,0.55)',
                    border: '1px solid rgba(201,169,110,0.12)',
                    borderRadius: 6,
                    padding: '6px 12px',
                    fontFamily: '"DM Sans", sans-serif',
                    background: 'rgba(201,169,110,0.04)',
                    backdropFilter: 'blur(8px)',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Services() {
  const [open, setOpen] = useState(0)
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-80px' })
  const [locale, t] = useT()
  const services = getServices(t)

  return (
    <section
      id="services"
      style={{
        padding: 'clamp(80px, 12vh, 140px) clamp(20px, 8vw, 120px)',
        background: '#03050F',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <AuroraLayer variant="services" />

      <div style={{ maxWidth: 1040, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ marginBottom: 64 }}
        >
          <div style={{
            fontSize: 11,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'rgba(208,178,124,0.5)',
            fontFamily: '"DM Sans", sans-serif',
            marginBottom: 16,
          }}>
            {t('What We Do', 'ماذا نفعل')}
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 58px)',
            fontWeight: 700,
            fontFamily: '"DM Sans", sans-serif',
            color: 'rgba(255,255,255,0.88)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            margin: 0,
          }}>
            {t('A system built for', 'نظام مصمَّم لـ')}<br />
            <span style={{
              background: 'linear-gradient(135deg, #A8895A 0%, #C9A96E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>{t('measurable growth', 'نمو قابل للقياس')}</span>
          </h2>
        </motion.div>

        {/* Accordion */}
        <div style={{ borderTop: '1px solid rgba(201,169,110,0.08)' }}>
          {services.map((svc, i) => (
            <AccordionRow
              key={svc.num}
              svc={svc}
              index={i}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
