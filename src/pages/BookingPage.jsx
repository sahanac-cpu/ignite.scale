import SEOMeta from '../components/SEOMeta'
import { useT } from '../i18n/locale'
import Navbar from '../components/Navbar'
import Booking from '../components/Booking'
import Footer from '../components/Footer'

const FAQS = [
  { q: 'What happens in a Speed-to-Lead System Audit?', a: 'We map the current process, identify the response gaps and confirm the right implementation scope: the enquiry routes you already have, how long a first response actually takes, and what must be built before launch. The map is provided whether or not you engage Ignite Scale.' },
  { q: 'Is the audit really free?', a: 'Yes — and deliberately limited to six per month so each one gets senior attention. The roadmap is yours to keep either way.' },
  { q: 'Who qualifies for an audit?', a: 'Established service businesses with an offer that already sells, a team ready to follow up enquiries, and a genuine reason to build owned pipeline. If that is not you yet, our articles are the better starting point.' },
  { q: 'What does the system cost?', a: 'There is a one-time setup investment for the build and a monthly management fee from go-live, quoted in pounds sterling (£). Both tiers are published on the pricing page; the audit confirms which scope fits.' },
]

export default function BookingPage() {
  const [locale] = useT()
  const base = locale === 'ar' ? '/ar' : ''
  return (
    <>
      <SEOMeta
        title="Book a Speed-to-Lead System Audit | Ignite Scale"
        description="We map the current process, identify the response gaps and confirm the right implementation scope for the 24/7 speed-to-lead system. Six audits per month."
        canonical={`https://ignite-scale.com${base}/audit`}
        locale={locale}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Speed-to-Lead System Audit', url: '/audit' }]}
        faqs={FAQS}
        service={{
          name: 'Speed-to-Lead System Audit',
          serviceType: 'Marketing Audit',
          description: 'A diagnostic of a business’s enquiry routes and response times that confirms the right implementation scope.',
        }}
      />
      <div style={{ background: '#03050F', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ paddingTop: 80 }}>
          <Booking />
        </main>
        <Footer />
      </div>
    </>
  )
}
