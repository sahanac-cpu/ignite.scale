import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { GROWTH_PAGES } from './lib/growthPages'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import './index.css'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import LeftNav from './components/LeftNav'
import Chatbot from './components/Chatbot'
import CookieConsent from './components/CookieConsent'
import ScrollToTop from './components/ScrollToTop'

/* Homepage stays eager: it's the LCP entry point for the most-visited route.
   Every other page is lazy-loaded — Vite will emit a separate chunk per file. */
import HomePage from './pages/HomePage'

const GrowthPage                = lazy(() => import('./pages/GrowthPage'))
const InvestmentPage            = lazy(() => import('./pages/InvestmentPage'))
const PricingPage               = lazy(() => import('./pages/PricingPage'))
const AboutPage                 = lazy(() => import('./pages/AboutPage'))
const ServicesPage              = lazy(() => import('./pages/ServicesPage'))
const BlogPostPage              = lazy(() => import('./pages/BlogPostPage'))
const ResultsPage               = lazy(() => import('./pages/ResultsPage'))
const ProcessPage               = lazy(() => import('./pages/ProcessPage'))
const BookingPage               = lazy(() => import('./pages/BookingPage'))
const FAQPage                   = lazy(() => import('./pages/FAQPage'))
const NotFoundPage              = lazy(() => import('./pages/NotFoundPage'))
const PrivacyPage               = lazy(() => import('./pages/PrivacyPage'))
const TermsPage                 = lazy(() => import('./pages/TermsPage'))
const CookiesPage               = lazy(() => import('./pages/CookiesPage'))

const ROUTE_DEFS = [
  ['/privacy', PrivacyPage],
  ['/terms', TermsPage],
  ['/cookies', CookiesPage],
  ['/services', ServicesPage],
  ['/investment', InvestmentPage],
  ['/about', AboutPage],
  ['/results', ResultsPage],
  ['/process', ProcessPage],
  ['/audit', BookingPage],
  ['/faq', FAQPage],
  ['/pricing', PricingPage],
]

/* Retired URLs → new canonical destinations (mirrors the 301s in vercel.json for client-side nav).
   The geo-targeted keyword pages were retired with the repositioning: every one of them now
   points at the equivalent system, service or industry page. */
const REDIRECTS = [
  ['/book', '/audit'],
  /* Advertising was retired as a service: the ad-service pages and the ad-tactic blog
     posts now point at the system pages that replaced them. */
  ['/services/paid-social', '/services/client-acquisition-systems'],
  ['/services/google-ads', '/services/client-acquisition-systems'],
  ['/services/creative', '/services/client-acquisition-systems'],
  ['/blog/meta-ads-mistakes', '/services/client-acquisition-systems'],
  ['/blog/tiktok-vs-instagram-ads', '/services/client-acquisition-systems'],
  ['/blog/reduce-cost-per-lead', '/services/speed-to-lead'],
  ['/services/funnels', '/services/crm-funnels'],
  ['/services/seo-uae', '/services/seo'],
  ['/tiktok-ads-dubai', '/services/client-acquisition-systems'],
  ['/meta-ads-dubai', '/services/client-acquisition-systems'],
  ['/meta-ads-agency-dubai', '/services/client-acquisition-systems'],
  ['/google-ads-agency-dubai', '/services/client-acquisition-systems'],
  ['/seo-agency-dubai', '/services/seo'],
  ['/seo-for-clinics-dubai', '/industries/medical-clinics'],
  ['/clinic-marketing-dubai', '/industries/medical-clinics'],
  ['/aesthetic-clinic-marketing-dubai', '/industries/aesthetic-clinics'],
  ['/dental-clinic-marketing-dubai', '/industries/dental-clinics'],
  ['/crm-funnels-dubai', '/services/crm-funnels'],
  ['/whatsapp-follow-up-automation-dubai', '/services/speed-to-lead'],
  ['/lead-generation-agency-dubai', '/services/client-acquisition-systems'],
  ['/landing-pages-dubai', '/services/client-acquisition-systems'],
  ['/client-acquisition-system-uae', '/services/client-acquisition-systems'],
  ['/client-acquisition-system-dubai', '/services/client-acquisition-systems'],
  ['/real-estate-lead-generation-dubai', '/industries/real-estate'],
  ['/business-setup-lead-generation-dubai', '/industries/business-setup'],
  ['/dubai-marketing-agency', '/services/client-acquisition-systems'],
  ['/web-design-dubai', '/services/client-acquisition-systems'],
  ['/case-study/dubai-real-estate-4-8x-roas', '/results'],
  ['/case-study/dubai-cosmetics-320-leads', '/results'],
]

/* Minimal loading state matched to the brand. Avoids layout shift while a chunk loads. */
function RouteLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#03050F',
      }}
      aria-busy="true"
      aria-live="polite"
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          border: '2px solid rgba(255,255,255,0.08)',
          borderTopColor: '#D8BD8A',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      {/* reducedMotion="user" makes every framer-motion animation respect the OS setting. */}
      <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Preloader />
      <Cursor />
      <LeftNav />

      <div className="min-h-screen" style={{ background: '#03050F' }}>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<><Navbar /><HomePage /></>} />
            <Route path="/ar" element={<><Navbar /><HomePage /></>} />

            {ROUTE_DEFS.map(([path, Comp]) => (
              <Route key={path} path={path} element={<Comp />} />
            ))}
            {ROUTE_DEFS.map(([path, Comp]) => (
              <Route key={`ar${path}`} path={`/ar${path}`} element={<Comp />} />
            ))}

            {/* Growth architecture: service hubs and industry pages (data-driven). */}
            {GROWTH_PAGES.map((p) => (
              <Route key={p.path} path={p.path} element={<GrowthPage path={p.path} />} />
            ))}
            {GROWTH_PAGES.map((p) => (
              <Route key={`ar${p.path}`} path={`/ar${p.path}`} element={<GrowthPage path={p.path} />} />
            ))}

            {/* Retired URLs */}
            {REDIRECTS.map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            {REDIRECTS.map(([from, to]) => (
              <Route key={`ar${from}`} path={`/ar${from}`} element={<Navigate to={`/ar${to}`} replace />} />
            ))}

            {/* Dynamic markdown-driven blog posts: /blog/<slug> + /ar/blog/<slug>.
                Posts live as MD files in content/blog/ — just drop a file in to publish. */}
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/ar/blog/:slug" element={<BlogPostPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        <Chatbot />
        <CookieConsent />
      </div>
      <Analytics />
      <SpeedInsights />
      </MotionConfig>
    </BrowserRouter>
  )
}
