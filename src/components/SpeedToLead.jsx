import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useT } from '../i18n/locale'

const ease = [0.22, 1, 0.36, 1]

/* Headline feature of the whole offer: every lead contacted within three minutes,
   around the clock. Reuses the section/glass/btn patterns already used across the site. */
export default function SpeedToLead() {
  const [locale, t] = useT()
  const base = locale === 'ar' ? '/ar' : ''

  const points = [
    {
      n: '01',
      h: t('Three minutes, every time', 'ثلاث دقائق في كل مرة'),
      p: t(
        'Every new lead gets a useful first response within three minutes of arriving — not a receipt, an actual reply that qualifies and offers a booking slot.',
        'كل عميل محتمل يتلقى رداً مفيداً خلال ثلاث دقائق من وصوله — ليس إشعار استلام، بل رد فعلي يؤهّل ويعرض موعداً.'
      ),
    },
    {
      n: '02',
      h: t('Around the clock, every day', 'على مدار الساعة كل يوم'),
      p: t(
        'Nights, weekends and public holidays included. A large share of enquiries arrive when nobody is at a desk, and those are exactly the ones competitors lose.',
        'الليالي وعطلات نهاية الأسبوع والأعياد ضمن التغطية. نسبة كبيرة من الاستفسارات تصل خارج الدوام، وهي بالضبط ما يخسره المنافسون.'
      ),
    },
    {
      n: '03',
      h: t('Every channel the lead used', 'كل قناة استخدمها العميل'),
      p: t(
        'WhatsApp, SMS, email, web form, ad lead form or phone. The response goes back on the channel the lead chose, logged against the record in your CRM.',
        'واتساب أو الرسائل أو البريد أو نموذج الموقع أو نموذج الإعلان أو الهاتف. يعود الرد على القناة التي اختارها العميل، ويُسجَّل في CRM.'
      ),
    },
    {
      n: '04',
      h: t('Then a human, with context', 'ثم إنسان بكامل السياق'),
      p: t(
        'The automated layer buys the first minutes. Your team picks the conversation up with the full history in front of them, under a visible response SLA.',
        'الطبقة الآلية تكسب الدقائق الأولى. يستلم فريقك المحادثة وأمامه كامل السجل، ضمن مستوى خدمة واضح.'
      ),
    },
  ]

  return (
    <section
      id="speed-to-lead"
      style={{
        borderTop: '1px solid var(--line)',
        background: 'var(--sec-hero)',
        padding: 'clamp(64px, 10vh, 130px) clamp(22px, 7vw, 110px)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 18 }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, background: 'var(--accent)', display: 'inline-block' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 500 }}>
              {t('The headline feature', 'الميزة الأبرز')}
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(32px, 5.2vw, 66px)',
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
              margin: 0,
              maxWidth: '18ch',
            }}
          >
            {t('Every lead answered in ', 'كل عميل يتلقى رداً خلال ')}
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>{t('three minutes', 'ثلاث دقائق')}</span>
            {t('. Twenty-four hours a day.', '. على مدار الساعة.')}
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(14.5px, 1.4vw, 16.5px)',
              lineHeight: 1.85,
              color: 'var(--ink-dim)',
              margin: '24px 0 0',
              maxWidth: '64ch',
            }}
          >
            {t(
              'Response speed is the single largest lever on booking rate, and it is the one most businesses lose by default: enquiries arriving at 9pm on a Saturday sit until Monday, by which point the buyer has already spoken to someone else. So the system carries one commitment you can check on every single lead — contacted within three minutes, at any hour, on any day.',
              'سرعة الاستجابة هي أكبر عامل مؤثر على معدل الحجز، وهي ما تخسره معظم الأنشطة تلقائياً: استفسار يصل مساء السبت يبقى حتى الاثنين، وحينها يكون المشتري قد تحدّث مع غيرك. لذلك يحمل النظام التزاماً واحداً يمكنك التحقق منه على كل عميل — تواصل خلال ثلاث دقائق في أي ساعة وأي يوم.'
            )}
          </p>
        </motion.div>

        <div className="stl-grid">
          {points.map((pt, i) => (
            <motion.div
              key={pt.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease, delay: i * 0.06 }}
              className="glass gradient-border rounded-sm"
              style={{ padding: 'clamp(22px, 2.6vw, 32px)' }}
            >
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--accent)' }}>{pt.n}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(19px, 2vw, 25px)', letterSpacing: '-0.01em', color: 'var(--ink)', margin: '10px 0 10px' }}>
                {pt.h}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.75, color: 'var(--ink-dim)', margin: 0 }}>{pt.p}</p>
            </motion.div>
          ))}
        </div>

        <div style={{ marginTop: 'clamp(28px, 4vw, 40px)', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <Link
            to={`${base}/services/speed-to-lead`}
            className="btn-primary"
            data-cursor="hover"
            style={{ fontSize: 12, padding: '14px 32px', textDecoration: 'none', display: 'inline-block', fontWeight: 600, letterSpacing: '0.05em' }}
          >
            {t('How the 3-minute rule works', 'كيف تعمل قاعدة الثلاث دقائق')}
          </Link>
          <Link
            to={`${base}/audit`}
            data-cursor="hover"
            style={{ fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '14px 26px', borderRadius: 999, border: '1px solid var(--line-strong)', color: 'var(--ink-dim)', fontFamily: 'var(--font-body)', fontWeight: 500, textDecoration: 'none', display: 'inline-block' }}
          >
            {t('Book an Audit →', 'احجز تدقيقاً ←')}
          </Link>
        </div>
      </div>

      <style>{`
        .stl-grid {
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;
          margin-top: clamp(36px, 5vw, 56px);
        }
        @media (max-width: 860px) { .stl-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  )
}
