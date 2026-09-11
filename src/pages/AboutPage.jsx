import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEOMeta from '../components/SEOMeta'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useT } from '../i18n/locale'

const ease = [0.22, 1, 0.36, 1]

const PRINCIPLES = [
  { h: 'Systems over campaigns', p: 'A campaign expires; infrastructure compounds. Everything we build — pipelines, automations, pages, tracking — keeps working and belongs to the client.' },
  { h: 'Booked appointments, not vanity metrics', p: 'We do not report reach. The chain we manage and measure is source → lead → appointment → show → revenue, and clients see the same live dashboard we do.' },
  { h: 'Honesty as a feature', p: 'If a channel underperforms, clients hear it from us first, with the fix or the recommendation to switch it off. Honest reporting is cheaper than a wasted quarter.' },
  { h: 'You own everything', p: 'The CRM, the automations, the tracking and the data are client property, held in the client’s own accounts — during the engagement and after it.' },
]

export default function AboutPage() {
  const [locale] = useT()
  const base = locale === 'ar' ? '/ar' : ''

  return (
    <>
      <SEOMeta
        title="About Ignite Scale — Client Acquisition Systems, Built Around Speed"
        description="Ignite Scale installs 24/7 speed-to-lead systems with SEO for service businesses across many industries: clinics, real estate, home services, consultants and premium services. Every valid new enquiry called within three minutes, day or night."
        canonical={`https://ignite-scale.com${base}/about`}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'About', url: '/about' }]}
      />
      <Navbar />
      <main style={{ background: 'var(--sec-hero)' }}>
        <section style={{ padding: 'clamp(130px, 18vh, 200px) clamp(22px, 7vw, 110px) clamp(50px, 7vh, 80px)' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 24 }}>
              <span aria-hidden="true" style={{ width: 7, height: 7, background: 'var(--accent)', display: 'inline-block' }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--accent)' }}>About</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease }}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(34px, 5.6vw, 66px)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--ink)', margin: 0, maxWidth: '20ch' }}
            >
              Speed to lead. Save hours. <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>24/7</span>.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease, delay: 0.12 }}
              style={{ marginTop: 28, maxWidth: '64ch', fontFamily: 'var(--font-body)', fontSize: 'clamp(15px, 1.5vw, 17px)', lineHeight: 1.85, color: 'var(--ink-dim)' }}
            >
              Ignite Scale installs 24/7 speed-to-lead systems for service businesses across many industries —
              clinics, real estate, home services, education, consultancies and premium services. We are not an
              advertising agency: we do not sell posts, reach, brand awareness or media management. We design,
              install and run the infrastructure — lead capture into one CRM, a first call within three minutes,
              scripted qualification, booking or handoff, tracking and attribution — and we optimise your priority
              pages for search visibility and enquiry conversion. Every valid new enquiry is called within three
              minutes, including after hours.
            </motion.p>
          </div>
        </section>

        <section style={{ borderTop: '1px solid var(--line)', padding: 'clamp(48px, 8vh, 100px) clamp(22px, 7vw, 110px)', background: 'var(--sec-results)' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(26px, 3.4vw, 42px)', letterSpacing: '-0.02em', color: 'var(--ink)', margin: '0 0 18px' }}>
              How we scope and price
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.85, color: 'var(--ink-dim)', maxWidth: '68ch', margin: 0 }}>
              There is a one-time setup investment for the build and a monthly management fee from go-live, and
              both figures are published rather than negotiated in the dark. Clients are buying a revenue system,
              not a content calendar: rigorous scoping, transparent reporting and no inflated promises. We are not
              tied to one city or one industry — the system is the product, and it is installed wherever the
              business operates.
            </p>
          </div>
        </section>

        <section style={{ borderTop: '1px solid var(--line)', padding: 'clamp(48px, 8vh, 100px) clamp(22px, 7vw, 110px)' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(26px, 3.4vw, 42px)', letterSpacing: '-0.02em', color: 'var(--ink)', margin: '0 0 clamp(24px,3vw,36px)' }}>
              How we <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>operate</span>
            </h2>
            <div className="about-grid">
              {PRINCIPLES.map((pr, i) => (
                <motion.div
                  key={pr.h}
                  initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.55, ease, delay: i * 0.06 }}
                  className="glass gradient-border rounded-sm"
                  style={{ padding: 'clamp(22px, 2.6vw, 32px)' }}
                >
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--accent)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(19px, 2vw, 24px)', color: 'var(--ink)', margin: '10px 0 10px' }}>{pr.h}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.75, color: 'var(--ink-dim)', margin: 0 }}>{pr.p}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ borderTop: '1px solid var(--line)', padding: 'clamp(64px, 10vh, 120px) clamp(22px, 7vw, 110px)', textAlign: 'center' }}>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.02em', color: 'var(--ink)', margin: 0 }}>
              See what the system would look like in <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>your business</span>.
            </h2>
            <div style={{ marginTop: 32 }}>
              <Link to={`${base}/audit`} className="btn-primary" data-cursor="hover" style={{ fontSize: 12, padding: '16px 38px', textDecoration: 'none', display: 'inline-block', fontWeight: 600, letterSpacing: '0.05em' }}>
                Book a Speed-to-Lead System Audit
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        .about-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
        @media (max-width: 760px) { .about-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  )
}
