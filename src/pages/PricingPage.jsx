import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import SEOMeta from '../components/SEOMeta'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Packages from '../components/Packages'
import ProcessSteps from '../components/ProcessSteps'
import { useT } from '../i18n/locale'

const ease = [0.22, 1, 0.36, 1]

export default function PricingPage() {
  const [locale, t] = useT()
  const base = locale === 'ar' ? '/ar' : ''
  const reduce = useReducedMotion()

  return (
    <>
      <SEOMeta
        title={t(
          'Packages and Pricing — Speed-to-Lead System | Ignite Scale',
          'الحزم والأسعار — نظام الاستجابة السريعة | Ignite Scale'
        )}
        description={t(
          'Two implementation tiers for the 24/7 speed-to-lead system: Single Location at £1,950 setup and £975 per month, Multi-Location at £2,650 setup and £1,250 per month. Full scope of what each includes.',
          'مستويان لتنفيذ نظام الاستجابة السريعة على مدار الساعة: موقع واحد بإعداد £1,950 و£975 شهرياً، ومواقع متعددة بإعداد £2,650 و£1,250 شهرياً. مع النطاق الكامل لكل مستوى.'
        )}
        canonical={`https://ignite-scale.com${base}/pricing`}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Pricing', url: '/pricing' }]}
      />
      <Navbar />
      <main style={{ background: 'var(--sec-hero)', paddingTop: 'clamp(52px, 6vh, 80px)' }}>
        <Packages />
        <ProcessSteps />

        {/* Closing CTA */}
        <section
          style={{
            background: 'var(--sec-booking)',
            padding: 'clamp(70px, 11vh, 140px) clamp(18px, 6vw, 110px)',
            borderTop: '1px solid var(--line-soft)',
          }}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease }}
            style={{ maxWidth: 1140, margin: '0 auto' }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(30px, 5vw, 60px)',
                lineHeight: 1.06,
                letterSpacing: '-0.02em',
                color: 'var(--ink)',
                margin: 0,
                maxWidth: '22ch',
              }}
            >
              {t('Book a Speed-to-Lead System Audit', 'احجز مراجعة لنظام الاستجابة السريعة')}
            </h2>
            <p
              style={{
                marginTop: 22,
                maxWidth: '66ch',
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(14.5px, 1.4vw, 17px)',
                lineHeight: 1.85,
                color: 'var(--ink-dim)',
              }}
            >
              {t(
                'We will map the current process, identify the response gaps and confirm the right implementation scope.',
                'سنرسم العملية الحالية، ونحدّد فجوات الاستجابة، ونؤكّد نطاق التنفيذ المناسب.'
              )}
            </p>
            <div
              style={{
                marginTop: 34,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '18px 28px',
              }}
            >
              <Link to={`${base}/audit`} className="btn-primary inline-block" data-cursor="hover">
                {t('Book a system audit', 'احجز مراجعة للنظام')}
              </Link>
              <a
                href="mailto:admin@ignite-scale.com"
                data-cursor="hover"
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 13,
                  letterSpacing: '0.06em',
                  color: 'var(--ink-dim)',
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--line)',
                  paddingBottom: 3,
                  overflowWrap: 'anywhere',
                }}
              >
                admin@ignite-scale.com
              </a>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  )
}
