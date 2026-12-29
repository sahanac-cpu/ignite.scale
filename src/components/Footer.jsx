import { Link } from 'react-router-dom'
import { useT } from '../i18n/locale'

export default function Footer() {
  const [locale, t] = useT()
  const base = locale === 'ar' ? '/ar' : ''

  const footerLinks = [
    {
      title: t('The System', 'النظام'),
      links: [
        { label: t('Client Acquisition Systems', 'أنظمة اكتساب العملاء'), href: `${base}/services/client-acquisition-systems` },
        { label: t('24/7 Speed-to-Lead', 'الاستجابة على مدار الساعة'), href: `${base}/services/speed-to-lead` },
        { label: t('CRM Funnels', 'قمعات CRM'), href: `${base}/services/crm-funnels` },
        { label: t('SEO on priority pages', 'تحسين البحث للصفحات ذات الأولوية'), href: `${base}/services/seo` },
        { label: t('Reporting & Attribution', 'التقارير ونسب الإيرادات'), href: `${base}/services/reporting-attribution` },
      ],
    },
    {
      title: t('Industries', 'القطاعات'),
      links: [
        { label: t('Medical Clinics', 'العيادات الطبية'), href: `${base}/industries/medical-clinics` },
        { label: t('Aesthetic Clinics', 'عيادات التجميل'), href: `${base}/industries/aesthetic-clinics` },
        { label: t('Real Estate', 'العقارات'), href: `${base}/industries/real-estate` },
        { label: t('Home & Premium Services', 'الخدمات المنزلية والمميزة'), href: `${base}/industries/luxury-services` },
        { label: t('B2B Consultants', 'استشارات B2B'), href: `${base}/industries/b2b-consultants` },
      ],
    },
    {
      title: t('Company', 'الشركة'),
      links: [
        { label: t('About', 'من نحن'), href: `${base}/about` },
        { label: t('Process', 'العملية'), href: `${base}/process` },
        { label: t('Results', 'النتائج'), href: `${base}/results` },
        { label: t('Packages & Pricing', 'الحزم والأسعار'), href: `${base}/pricing` },
        { label: t('Build Stages', 'مراحل البناء'), href: `${base}/investment` },
        { label: t('FAQ', 'الأسئلة الشائعة'), href: `${base}/faq` },
        { label: t('Book an Audit', 'احجز تدقيقاً'), href: `${base}/audit` },
      ],
    },
    {
      title: t('Legal', 'قانوني'),
      links: [
        { label: t('Privacy Policy', 'سياسة الخصوصية'), href: `${base}/privacy` },
        { label: t('Terms of Service', 'شروط الخدمة'), href: `${base}/terms` },
        { label: t('Cookie Policy', 'سياسة الكوكيز'), href: `${base}/cookies` },
      ],
    },
  ]

  return (
    <footer className="relative border-t border-white/[0.05] overflow-hidden">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(201,169,110,0.04) 0%, transparent 65%)' }}
      />

      {/* CTA band */}
      <div className="border-b border-white/[0.05] py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:flex-wrap items-start md:items-center justify-between gap-8">
          {/* min-w-0 + a flexible basis stop the headline forcing the row wider than the
              viewport: below ~1100px the CTA button wraps onto its own line instead. */}
          <div className="min-w-0 flex-1 basis-[min(100%,30rem)]">
            <h3
              className="text-white font-body font-semibold leading-[1.06] tracking-tight break-words [text-wrap:balance]"
              style={{ fontSize: 'clamp(30px, 4.4vw, 64px)', maxWidth: '20ch' }}
            >
              {t('Ready to', 'هل أنت مستعد لِـ')}{' '}
              <em
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  // Cormorant's capitals are shorter than DM Sans's at the same font size, so
                  // scale it up to match "Ready to". Arabic uses a fallback font: no scaling.
                  fontSize: locale === 'ar' ? undefined : '1.12em',
                  lineHeight: 1,
                  // The gradient only paints inside this box, and the italic "?" leans past its
                  // edge. Pad the box so it isn't cut off; the margin cancels the extra width.
                  paddingInline: '0.15em',
                  marginInline: '-0.15em',
                  background: 'linear-gradient(135deg, #C9A96E, #D8BD8A)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t('Scale?', 'التوسّع؟')}
              </em>
            </h3>
            <p className="text-white/25 text-sm mt-4 max-w-xs font-body font-light leading-relaxed">
              {t(
                'You already know something in your funnel is leaking — usually the hours between an enquiry arriving and someone answering it. Find out exactly where, and what it’s costing you.',
                'أنت تعلم أن شيئاً ما في قمعك يتسرّب. اكتشف أين بالضبط — وكم يكلّفك.'
              )}
            </p>
          </div>
          <Link to={`${base}/audit`} className="btn-primary text-[11px] px-10 py-5 shrink-0">
            {t('Book a Speed-to-Lead System Audit', 'احجز تدقيق نظام سرعة الاستجابة')}
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="px-6 md:px-12 lg:px-24 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-1 mb-5" style={{ direction: 'ltr' }}>
              <span className="text-white font-body font-light tracking-[0.12em] text-[14px] uppercase">ignite</span>
              <span className="text-accent font-body font-light text-[14px]">.</span>
              <span className="text-white/50 font-body font-light tracking-[0.12em] text-[14px] uppercase">scale</span>
            </div>
            <p className="text-white/25 text-sm leading-relaxed max-w-xs mb-6 font-body font-light">
              {t(
                'A client acquisition systems company working with high-value service businesses. We build the lead capture, routing, 24/7 follow-up and attribution infrastructure that turns demand into booked appointments and reportable revenue — every lead contacted within three minutes.',
                'شركة أنظمة اكتساب عملاء تعمل مع الأنشطة الخدمية عالية القيمة. نبني بنية التقاط العملاء والتوجيه والمتابعة على مدار الساعة ونسب الإيرادات التي تحوّل الطلب إلى مواعيد محجوزة وإيرادات قابلة للقياس.'
              )}
            </p>
            <div className="space-y-2">
              <div className="label-sm">{t('Every lead answered in 3 minutes, 24/7', 'رد على كل عميل خلال ٣ دقائق على مدار الساعة')}</div>
              <a href="mailto:admin@ignite-scale.com" className="text-white/35 text-sm hover:text-accent transition-colors block font-body" style={{ direction: 'ltr' }}>
                admin@ignite-scale.com
              </a>
              <a href="tel:+971563210551" className="text-white/35 text-sm hover:text-accent transition-colors block font-body" style={{ direction: 'ltr' }}>
                +971 56 321 0551
              </a>
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <div className="label-sm mb-5">{section.title}</div>
              <ul className="space-y-3">
                {section.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="text-white/30 text-sm hover:text-white/70 transition-colors font-body font-light">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="label-sm">
            {t('© 2026 Ignite Scale. All rights reserved.', '© ٢٠٢٦ Ignite Scale. جميع الحقوق محفوظة.')}
          </div>
          <div className="flex items-center gap-5">
            {['Instagram', 'TikTok', 'LinkedIn', 'X'].map((s) => (
              <a key={s} href="#" className="label-sm hover:text-white/50 transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden select-none" aria-hidden>
        <div
          className="text-center font-body font-semibold leading-none tracking-tighter opacity-[0.018]"
          style={{ fontSize: 'clamp(80px, 18vw, 220px)', color: 'white', transform: 'translateY(22%)' }}
        >
          IGNITE.SCALE
        </div>
      </div>
    </footer>
  )
}
