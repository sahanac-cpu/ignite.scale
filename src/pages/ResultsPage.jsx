import SEOMeta from '../components/SEOMeta'
import { useT } from '../i18n/locale'
import Navbar from '../components/Navbar'
import Results from '../components/Results'
import Booking from '../components/Booking'
import Footer from '../components/Footer'

export default function ResultsPage() {
  const [locale, t] = useT()
  return (
    <>
      <SEOMeta
        title={t('What We Measure | Ignite Scale', 'ما الذي نقيسه | Ignite Scale')}
        description={t('The numbers the client acquisition system is judged on: speed-to-lead against the three-minute rule, lead-to-appointment rate, show rate, cost per booked appointment and attributed revenue.', 'الأرقام التي يُقاس بها نظام اكتساب العملاء: سرعة الاستجابة مقارنةً بقاعدة الثلاث دقائق، ومعدل التحويل إلى مواعيد، ومعدل الحضور، وتكلفة الموعد المحجوز، والإيراد المنسوب.')}
        canonical={locale === 'ar' ? 'https://ignite-scale.com/ar/results' : 'https://ignite-scale.com/results'}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'What We Measure', url: '/results' }]}
      />
      <div style={{ background: '#03050F', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ paddingTop: 80 }}>
          <Results />
          <Booking />
        </main>
        <Footer />
      </div>
    </>
  )
}
