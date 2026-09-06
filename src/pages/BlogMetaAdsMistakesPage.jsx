import SEOMeta from '../components/SEOMeta'
import { useT } from '../i18n/locale'
import Navbar from '../components/Navbar'
import Booking from '../components/Booking'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'

export default function BlogMetaAdsMistakesPage() {
  const [locale, t] = useT()
  const mistakes = [
    { num: '1', title: 'Not Using Custom Audiences', desc: 'Most brands waste 60% of their budget on cold audiences. Build custom audiences from your website visitors, email list, and past customers first. These convert 3-5× better.' },
    { num: '2', title: 'Changing Campaigns Too Frequently', desc: 'Meta\'s AI needs 2-4 weeks to optimize. Changing audiences, budgets, or creatives weekly breaks the algorithm. Set it, wait 21 days minimum, then optimize based on data.' },
    { num: '3', title: 'Ignoring Retargeting', desc: '95% of first-time visitors don\'t convert. Retargeting costs 70% less than cold traffic and converts 5-10× better. Always implement pixel + retargeting audiences.' },
    { num: '4', title: 'Slow Lead Response', desc: 'The biggest leak is not in the ad account at all. Leads that wait hours for a reply book far less often than leads answered in minutes — and enquiries that arrive at night usually wait until morning. Contact every lead within three minutes, around the clock.' },
    { num: '5', title: 'Setting Wrong Campaign Objective', desc: 'Using "Reach" when you want "Conversions" leaves money on the table. Choose objectives that match your actual goal: Conversions for leads, Sales for e-commerce.' },
  ]

  return (
    <>
      <SEOMeta
        title={t('5 Meta Ads Mistakes Costing You Money | Ignite Scale', '٥ أخطاء في إعلانات ميتا تكلّفك المال | Ignite Scale')}
        description={t('The 5 biggest Meta Ads mistakes growing businesses make, with actionable fixes that typically lift ROAS 50–100%.', 'أكبر ٥ أخطاء في إعلانات ميتا ترتكبها شركات الإمارات، مع حلول عملية ترفع العائد على الإنفاق ٥٠–١٠٠٪ في المعتاد.')}
        canonical={locale === 'ar' ? 'https://ignite-scale.com/ar/blog/meta-ads-mistakes' : 'https://ignite-scale.com/blog/meta-ads-mistakes'}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: '5 Meta Ads Mistakes', url: '/blog/meta-ads-mistakes' }]}
        article={{ datePublished: '2026-03-20', headline: '5 Meta Ads Mistakes Costing You Money' }}
      />
      <div style={{ background: '#03050F', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ paddingTop: 80 }}>
          <article style={{ padding: 'clamp(80px, 12vh, 140px) clamp(20px, 8vw, 120px)', background: '#03050F' }}>
            <div style={{ maxWidth: 800, margin: '0 auto' }}>
              <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <div style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(208,178,124,0.6)', marginBottom: 16, fontWeight: 500 }}>
                  Guide • 8 min read
                </div>
                <h1 style={{ fontSize: 'clamp(36px, 6vw, 58px)', fontWeight: 800, color: 'rgba(255,255,255,0.95)', margin: '0 0 24px 0', lineHeight: 1.1 }}>
                  5 Meta Ads Mistakes Costing Growing Businesses $50K+ Annually
                </h1>
                <p style={{ fontSize: '18px', lineHeight: 1.8, color: 'rgba(240,210,180,0.8)', margin: 0 }}>
                  Most growing brands are throwing money away on Meta Ads without realizing it. These 5 mistakes alone can reduce your ROAS by 50-70%. Here's how to fix them.
                </p>
              </motion.div>

              <div style={{ marginTop: 48, marginBottom: 48, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.3), transparent)' }} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 48 }}>
                {mistakes.map((mistake, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 28, alignItems: 'flex-start' }}
                  >
                    <div style={{
                      fontSize: 48,
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #C9A96E, #E6D2AE)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      lineHeight: 1,
                      opacity: 0.4,
                    }}>
                      {mistake.num}
                    </div>
                    <div>
                      <h2 style={{ fontSize: 20, fontWeight: 700, color: 'rgba(255,200,150,0.95)', margin: '0 0 12px 0', fontFamily: '"DM Sans", sans-serif' }}>
                        {mistake.title}
                      </h2>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(240,210,180,0.75)', margin: 0, fontFamily: '"DM Sans", sans-serif' }}>
                        {mistake.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div style={{ marginTop: 64, padding: 40, borderRadius: 12, border: '1px solid rgba(201,169,110,0.15)', background: 'rgba(201,169,110,0.05)' }}>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: 'rgba(255,255,255,0.9)', margin: '0 0 16px 0' }}>
                  The Bottom Line
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(240,210,180,0.75)', margin: 0 }}>
                  Most Meta Ads campaigns fail because of these 5 fixable mistakes. Fix them, and you'll see 50-100% improvement in ROAS within 30 days. Need help? Our team audits campaigns for free.
                </p>
              </div>
            </div>
          </article>

          <Booking />
        </main>
        <Footer />
      </div>
    </>
  )
}
