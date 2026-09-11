import SEOMeta from '../components/SEOMeta'
import { useT } from '../i18n/locale'
import Navbar from '../components/Navbar'
import FAQ from '../components/FAQ'
import Booking from '../components/Booking'
import Footer from '../components/Footer'

export default function FAQPage() {
  const [locale, t] = useT()
  return (
    <>
      <SEOMeta
        title={t('Client Acquisition FAQ | Ignite Scale', 'أسئلة شائعة حول اكتساب العملاء | Ignite Scale')}
        description={t('Answers to the most common questions businesses ask before installing the system with Ignite Scale: response speed, industries, what SEO covers, ownership, scope and cost.', 'إجابات لأكثر الأسئلة التي تطرحها الشركات قبل تركيب النظام مع Ignite Scale: سرعة الاستجابة والقطاعات وما يغطيه تحسين البحث والملكية والنطاق والتكلفة.')}
        canonical={locale === 'ar' ? 'https://ignite-scale.com/ar/faq' : 'https://ignite-scale.com/faq'}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'FAQ', url: '/faq' }]}
      />
      <div style={{ background: '#03050F', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ paddingTop: 80 }}>
          <FAQ />
          <Booking />
        </main>
        <Footer />
      </div>
    </>
  )
}
