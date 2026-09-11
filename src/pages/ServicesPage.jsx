import SEOMeta from '../components/SEOMeta'
import { useT } from '../i18n/locale'
import Navbar from '../components/Navbar'
import Services from '../components/Services'
import Booking from '../components/Booking'
import Footer from '../components/Footer'

export default function ServicesPage() {
  const [locale, t] = useT()
  return (
    <>
      <SEOMeta
        title={t('What We Build — Speed-to-Lead & SEO | Ignite Scale', 'ما نبنيه — الاستجابة السريعة وتحسين البحث | Ignite Scale')}
        description={t('What the system installs: 24/7 speed-to-lead calling within three minutes, lead capture and routing in one CRM, scripted qualification, tracking and attribution, and SEO on your priority pages.', 'ما يركّبه النظام: اتصال خلال ثلاث دقائق على مدار الساعة، والتقاط العملاء وتوجيههم في CRM واحد، وتأهيل بنص معتمد، وتتبّع ونسب الإيرادات، وتحسين البحث لصفحاتك ذات الأولوية.')}
        canonical={locale === 'ar' ? 'https://ignite-scale.com/ar/services' : 'https://ignite-scale.com/services'}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }]}
      />
      <div style={{ background: '#03050F', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ paddingTop: 80 }}>
          <Services />
          <Booking />
        </main>
        <Footer />
      </div>
    </>
  )
}
