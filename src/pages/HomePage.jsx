import SEOMeta from '../components/SEOMeta'
import Hero from '../components/Hero'
import SpeedToLead from '../components/SpeedToLead'
import AcquisitionSystem from '../components/AcquisitionSystem'
import ServicesSummary from '../components/ServicesSummary'
import Results from '../components/Results'
import Booking from '../components/Booking'
import Footer from '../components/Footer'
import BookingPopup from '../components/BookingPopup'
import { useEffect } from 'react'
import { useT } from '../i18n/locale'

export default function HomePage() {
  const [locale, t] = useT()
  const canonical = locale === 'ar' ? 'https://ignite-scale.com/ar' : 'https://ignite-scale.com/'

  // if we arrived here from another page asking to scroll to a section
  useEffect(() => {
    const target = sessionStorage.getItem('ig_scroll')
    if (!target) return
    sessionStorage.removeItem('ig_scroll')
    const tryScroll = (attempt = 0) => {
      const el = document.getElementById(target)
      if (el) {
        const top = el.getBoundingClientRect().top + (document.documentElement.scrollTop || window.scrollY || 0)
        document.documentElement.scrollTop = top
        window.scrollTo(0, top)
      } else if (attempt < 20) {
        setTimeout(() => tryScroll(attempt + 1), 100)
      }
    }
    setTimeout(() => tryScroll(), 400)
  }, [])

  return (
    <>
      <SEOMeta
        title={t(
          'Client Acquisition Systems — 24/7 Speed-to-Lead | Ignite Scale',
          'أنظمة اكتساب العملاء — استجابة على مدار الساعة | Ignite Scale'
        )}
        description={t(
          'Ignite Scale installs 24/7 speed-to-lead systems with SEO for businesses across many industries: lead capture into one CRM, a first call within three minutes, scripted qualification, booking or handoff, and SEO on your priority pages.',
          'تُركّب Ignite Scale أنظمة استجابة على مدار الساعة مع تحسين البحث للأنشطة في قطاعات متعددة: التقاط العملاء في CRM واحد، واتصال أول خلال ثلاث دقائق، وتأهيل بنص معتمد، وحجز أو تسليم، وتحسين صفحاتك ذات الأولوية.'
        )}
        canonical={canonical}
        locale={locale}
        breadcrumbs={[{ name: t('Home', 'الرئيسية'), url: locale === 'ar' ? '/ar' : '/' }]}
      />
      <main>
        <Hero />
        <SpeedToLead />
        <AcquisitionSystem />
        <ServicesSummary />
        <Results />
        <Booking />
      </main>
      <Footer />
      <BookingPopup />
    </>
  )
}
