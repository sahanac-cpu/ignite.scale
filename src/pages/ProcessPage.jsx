import SEOMeta from '../components/SEOMeta'
import { useT } from '../i18n/locale'
import Navbar from '../components/Navbar'
import Process from '../components/Process'
import Booking from '../components/Booking'
import Footer from '../components/Footer'

export default function ProcessPage() {
  const [locale, t] = useT()
  return (
    <>
      <SEOMeta
        title={t('How It Works — Capture, Respond, Qualify, Book, Optimise | Ignite Scale', 'كيف يعمل — التقاط واستجابة وتأهيل وحجز وتحسين | Ignite Scale')}
        description={t('The five steps of the system: enquiries captured in one CRM, a first call within three minutes 24/7, scripted qualification, booking or handoff, then ongoing optimisation of calls, outcomes and search performance.', 'خطوات النظام الخمس: التقاط الاستفسارات في CRM واحد، واتصال أول خلال ثلاث دقائق على مدار الساعة، وتأهيل بنص معتمد، وحجز أو تسليم، ثم تحسين مستمر للمكالمات والنتائج وأداء البحث.')}
        canonical={locale === 'ar' ? 'https://ignite-scale.com/ar/process' : 'https://ignite-scale.com/process'}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Process', url: '/process' }]}
      />
      <div style={{ background: '#03050F', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ paddingTop: 80 }}>
          <Process />
          <Booking />
        </main>
        <Footer />
      </div>
    </>
  )
}
