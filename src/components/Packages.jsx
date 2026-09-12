import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useT } from '../i18n/locale'

const ease = [0.22, 1, 0.36, 1]

/* Two-tier scope and investment, taken verbatim in substance from the client brochure.
   Figures are the client's own published prices (GBP) — nothing here is inferred. */
function getTiers(t) {
  return [
    {
      key: 'single',
      eyebrow: t('One location', 'موقع واحد'),
      name: t('Single Location', 'موقع واحد'),
      positioning: t(
        'For one operating team with a straightforward response path.',
        'لفريق تشغيلي واحد بمسار استجابة مباشر.'
      ),
      setup: '£1,950',
      setupLabel: t('one-time setup', 'إعداد لمرة واحدة'),
      monthly: '£975',
      monthlyLabel: t('per month', 'شهرياً'),
      monthlyNote: t('monthly management from go-live', 'الإدارة الشهرية من تاريخ الانطلاق'),
      includesLabel: t('Includes', 'يشمل'),
      includes: [
        t('Lead journey audit and workflow map', 'مراجعة رحلة العميل ورسم مسار العمل'),
        t('1 CRM pipeline, up to 5 users and 3 source connections', 'خط أنابيب CRM واحد، حتى ٥ مستخدمين و٣ اتصالات مصادر'),
        t('24/7 speed-to-lead calling configured within 3 minutes', 'اتصال بالعملاء على مدار الساعة، مضبوط على ثلاث دقائق'),
        t('Prepared first-contact script and qualification flow', 'نص تواصل أول جاهز ومسار تأهيل'),
        t('Qualification, booking or handoff, and CRM outcome logging', 'التأهيل، الحجز أو التسليم، وتسجيل النتيجة في CRM'),
        t('One permission-based 7-day follow-up sequence', 'تسلسل متابعة واحد لمدة ٧ أيام بموجب الإذن'),
        t('Meta Pixel, key events, UTM tracking and retargeting audiences', 'بكسل ميتا، والأحداث الرئيسية، وتتبّع UTM، وجماهير إعادة الاستهداف'),
        t('SEO audit and on-page optimisation for up to 5 priority pages', 'مراجعة SEO وتحسين الصفحات لما يصل إلى ٥ صفحات ذات أولوية'),
        t('Dashboard, end-to-end testing and 1 training session', 'لوحة متابعة، واختبار شامل، وجلسة تدريب واحدة'),
      ],
    },
    {
      key: 'multi',
      eyebrow: t('Up to 3 locations', 'حتى ٣ مواقع'),
      name: t('Multi-Location', 'مواقع متعددة'),
      positioning: t(
        'For shared oversight with controlled routing across locations.',
        'لإشراف مشترك مع توجيه مضبوط بين المواقع.'
      ),
      setup: '£2,650',
      setupLabel: t('one-time setup', 'إعداد لمرة واحدة'),
      monthly: '£1,250',
      monthlyLabel: t('per month', 'شهرياً'),
      monthlyNote: t('monthly management from go-live', 'الإدارة الشهرية من تاريخ الانطلاق'),
      includesLabel: t('Includes', 'يشمل'),
      includes: [
        t('Everything in the Single Location system', 'كل ما في نظام الموقع الواحد'),
        t('Up to 3 location views, 15 users and 6 source connections', 'حتى ٣ عروض مواقع، و١٥ مستخدماً، و٦ اتصالات مصادر'),
        t('Routing by service, location or postcode', 'التوجيه حسب الخدمة أو الموقع أو الرمز البريدي'),
        t('Location-aware call scripts and qualification flows', 'نصوص اتصال ومسارات تأهيل مخصّصة لكل موقع'),
        t('Location fallback and exception handling', 'التحويل البديل بين المواقع ومعالجة الاستثناءات'),
        t('Location-level attribution and group reporting', 'نسب النتائج على مستوى الموقع وتقارير مجمّعة'),
        t('SEO optimisation for up to 10 service or location pages', 'تحسين SEO لما يصل إلى ١٠ صفحات خدمة أو موقع'),
        t('End-to-end testing and 2 training sessions', 'اختبار شامل وجلستا تدريب'),
      ],
    },
  ]
}

function Tick() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      style={{ flexShrink: 0, marginTop: 6 }}
    >
      <path
        d="M2 7l3 3 6-7"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TierCard({ tier, index, reduce }) {
  const [locale, t] = useT()
  const base = locale === 'ar' ? '/ar' : ''

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay: reduce ? 0 : index * 0.1 }}
      className="flex flex-col"
      style={{
        border: '1px solid var(--line)',
        background: 'rgba(201,169,110,0.025)',
        borderRadius: 4,
        padding: 'clamp(22px, 3.4vw, 40px)',
        minWidth: 0,
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 10,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: 14,
        }}
      >
        {tier.eyebrow}
      </div>

      {/* Name */}
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          fontSize: 'clamp(27px, 3.4vw, 40px)',
          lineHeight: 1.1,
          letterSpacing: '-0.015em',
          color: 'var(--ink)',
          margin: 0,
        }}
      >
        {tier.name}
      </h3>

      {/* Positioning */}
      <p
        style={{
          marginTop: 12,
          fontFamily: 'var(--font-body)',
          fontSize: 14,
          lineHeight: 1.75,
          color: 'var(--ink-dim)',
          maxWidth: '34ch',
        }}
      >
        {tier.positioning}
      </p>

      {/* Price block — wraps rather than clipping at narrow widths */}
      <div
        style={{
          marginTop: 26,
          paddingTop: 22,
          borderTop: '1px solid var(--line-soft)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '18px clamp(20px, 4vw, 44px)',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            dir="ltr"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(30px, 4vw, 44px)',
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: 'var(--ink)',
              opacity: 0.62,
              whiteSpace: 'nowrap',
            }}
          >
            {tier.setup}
          </div>
          <div
            style={{
              marginTop: 7,
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-mute)',
            }}
          >
            {tier.setupLabel}
          </div>
        </div>

        <span
          aria-hidden="true"
          style={{ width: 1, alignSelf: 'stretch', background: 'var(--line-soft)' }}
        />

        <div style={{ minWidth: 0 }}>
          <div
            dir="ltr"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(30px, 4vw, 44px)',
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: 'var(--ink)',
              opacity: 0.62,
              whiteSpace: 'nowrap',
            }}
          >
            {tier.monthly}
          </div>
          <div
            style={{
              marginTop: 7,
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-mute)',
            }}
          >
            {tier.monthlyLabel}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 14,
          fontFamily: 'var(--font-body)',
          fontSize: 12.5,
          lineHeight: 1.7,
          color: 'var(--ink-mute)',
        }}
      >
        {tier.monthlyNote}
      </div>

      {/* Includes */}
      <div
        style={{
          marginTop: 28,
          paddingTop: 24,
          borderTop: '1px solid var(--line-soft)',
          fontFamily: 'var(--font-body)',
          fontSize: 10,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--ink-mute)',
          marginBottom: 16,
        }}
      >
        {tier.includesLabel}
      </div>
      <ul style={{ listStyle: 'none', display: 'grid', gap: 12, margin: 0, padding: 0 }}>
        {tier.includes.map((item) => (
          <li
            key={item}
            style={{
              display: 'flex',
              gap: 11,
              alignItems: 'flex-start',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              lineHeight: 1.7,
              color: 'var(--ink-dim)',
            }}
          >
            <Tick />
            <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{item}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div style={{ marginTop: 'auto', paddingTop: 32 }}>
        <Link to={`${base}/audit`} className="btn-primary inline-block" data-cursor="hover">
          {t('Book a system audit', 'احجز مراجعة للنظام')}
        </Link>
      </div>
    </motion.article>
  )
}

export default function Packages() {
  const [, t] = useT()
  const reduce = useReducedMotion()
  const tiers = getTiers(t)

  return (
    <section
      id="packages"
      style={{
        background: 'var(--sec-services)',
        padding: 'clamp(70px, 11vh, 140px) clamp(18px, 6vw, 110px)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: 1140, margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease }}
          style={{ marginBottom: 'clamp(36px, 5vw, 64px)' }}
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
              {t('Scope and investment', 'النطاق والاستثمار')}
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
              maxWidth: '18ch',
            }}
          >
            {t('Clear scope. Clear investment.', 'نطاق واضح. استثمار واضح.')}
          </h2>
          <p
            style={{
              marginTop: 22,
              maxWidth: '62ch',
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(14.5px, 1.4vw, 17px)',
              lineHeight: 1.85,
              color: 'var(--ink-dim)',
            }}
          >
            {t(
              'Everything required to launch, operate and optimise the 24/7 speed-to-lead system.',
              'كل ما يلزم لإطلاق نظام الاستجابة السريعة على مدار الساعة وتشغيله وتحسينه.'
            )}
          </p>
        </motion.div>

        {/* Tiers — single column until there is genuine room for two */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: 'clamp(16px, 2.2vw, 28px)', alignItems: 'stretch' }}
        >
          {tiers.map((tier, i) => (
            <TierCard key={tier.key} tier={tier} index={i} reduce={reduce} />
          ))}
        </div>

        {/* Monthly management */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease }}
          style={{
            marginTop: 'clamp(26px, 3.5vw, 44px)',
            border: '1px solid var(--line-soft)',
            borderRadius: 4,
            padding: 'clamp(22px, 3vw, 36px)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 10,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: 14,
            }}
          >
            {t('Monthly management includes', 'تشمل الإدارة الشهرية')}
          </div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(14px, 1.35vw, 16px)',
              lineHeight: 1.85,
              color: 'var(--ink-dim)',
              maxWidth: '78ch',
            }}
          >
            {t(
              'Speed-to-lead monitoring, call-flow QA, script and workflow optimisation, issue resolution, performance reporting and SEO review for included pages. Single Location includes up to 2 changes per month; Multi-Location includes up to 4.',
              'مراقبة سرعة الاستجابة، وضبط جودة مسار الاتصال، وتحسين النصوص وسير العمل، وحل المشكلات، وتقارير الأداء، ومراجعة SEO للصفحات المشمولة. يشمل الموقع الواحد حتى تغييرين شهرياً؛ وتشمل المواقع المتعددة حتى ٤ تغييرات.'
            )}
          </p>
        </motion.div>

        {/* Optional next phase */}
        <p
          style={{
            marginTop: 'clamp(20px, 2.6vw, 30px)',
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            lineHeight: 1.8,
            color: 'var(--ink-mute)',
            maxWidth: '70ch',
          }}
        >
          {t(
            'Optional next phase: quote recovery and customer reactivation, scoped after the core system is stable.',
            'مرحلة تالية اختيارية: استعادة عروض الأسعار وإعادة تنشيط العملاء، تُحدَّد بعد استقرار النظام الأساسي.'
          )}
        </p>
      </div>
    </section>
  )
}
