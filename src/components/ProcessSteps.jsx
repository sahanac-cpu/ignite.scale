import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '../i18n/locale'

const ease = [0.22, 1, 0.36, 1]

/* The five brochure steps, verbatim in substance. */
function getSteps(t) {
  return [
    {
      num: '01',
      title: t('Capture', 'الالتقاط'),
      desc: t(
        'Forms, ads and approved message sources feed one CRM.',
        'النماذج والإعلانات ومصادر الرسائل المعتمدة تتجمّع في نظام CRM واحد.'
      ),
    },
    {
      num: '02',
      title: t('Respond', 'الاستجابة'),
      desc: t(
        'The system calls within three minutes, 24/7, even after hours.',
        'يتصل النظام خلال ثلاث دقائق، على مدار الساعة، وحتى خارج ساعات العمل.'
      ),
    },
    {
      num: '03',
      title: t('Qualify', 'التأهيل'),
      desc: t(
        'Your approved script guides questions and records answers.',
        'نصّك المعتمد يوجّه الأسئلة ويسجّل الأجوبة.'
      ),
    },
    {
      num: '04',
      title: t('Book', 'الحجز'),
      desc: t(
        'Qualified prospects are booked or handed to the right next step.',
        'يُحجَز العملاء المؤهّلون أو يُسلَّمون إلى الخطوة التالية الصحيحة.'
      ),
    },
    {
      num: '05',
      title: t('Optimise', 'التحسين'),
      desc: t(
        'Calls, outcomes, source data and SEO performance stay visible.',
        'المكالمات والنتائج وبيانات المصادر وأداء SEO تبقى مرئية.'
      ),
    },
  ]
}

export default function ProcessSteps() {
  const [, t] = useT()
  const reduce = useReducedMotion()
  const steps = getSteps(t)

  return (
    <section
      id="how-it-works"
      style={{
        background: 'var(--sec-hero)',
        padding: 'clamp(70px, 11vh, 140px) clamp(18px, 6vw, 110px)',
      }}
    >
      <div style={{ maxWidth: 1140, margin: '0 auto' }}>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease }}
          style={{ marginBottom: 'clamp(32px, 4.5vw, 56px)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 22 }}>
            <span
              aria-hidden="true"
              style={{ width: 7, height: 7, background: 'var(--accent)', display: 'inline-block' }}
            />
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                letterSpacing: '0.34em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
              }}
            >
              {t('The system', 'النظام')}
            </span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(32px, 5.4vw, 66px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
              margin: 0,
            }}
          >
            {t('How it works', 'كيف يعمل')}
          </h2>
        </motion.div>

        <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid var(--line-soft)' }}>
          {steps.map((step, i) => (
            <motion.li
              key={step.num}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease, delay: reduce ? 0 : i * 0.07 }}
              className="flex flex-col sm:flex-row"
              style={{
                gap: 'clamp(6px, 2.5vw, 32px)',
                padding: 'clamp(20px, 2.6vw, 30px) 0',
                borderBottom: '1px solid var(--line-soft)',
                alignItems: 'baseline',
              }}
            >
              <span
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  letterSpacing: '0.24em',
                  color: 'var(--accent)',
                  flexShrink: 0,
                  minWidth: 42,
                }}
              >
                {step.num}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                  margin: 0,
                  flexShrink: 0,
                  minWidth: 0,
                }}
                className="sm:min-w-[140px]"
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(14.5px, 1.4vw, 17px)',
                  lineHeight: 1.8,
                  color: 'var(--ink-dim)',
                  margin: 0,
                  maxWidth: '58ch',
                  minWidth: 0,
                }}
              >
                {step.desc}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
