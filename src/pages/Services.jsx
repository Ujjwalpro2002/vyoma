import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { PRICE } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import PaymentButton from '../components/PaymentButton'
import Reveal from '../components/Reveal'

export default function Services() {
  const { t, tr } = useLanguage()
  const [openFaq, setOpenFaq] = useState(0)

  const primary = t.services.fullReport
  const others = [
    { key: 'compatibility', data: t.services.compatibility, num: '02' },
    { key: 'careerDasha', data: t.services.career, num: '03' },
    { key: 'muhurat', data: t.services.muhurat, num: '04' },
  ]

  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <div className="mono" style={{ color: 'var(--oxide)' }}>{t.services.eyebrow}</div>
          <h1 className="display">{t.services.title}</h1>
          <p className="lead">{t.services.subtitle}</p>
          <div className="page-hero-meta">
            <span className="badge badge-dark">{tr('Complete written report', 'संपूर्ण लिखित रिपोर्ट')} · ₹{PRICE.fullReport}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Primary ₹299 report */}
          <div className="service-line">
            <Reveal><span className="feature-index">01 / ₹{PRICE.fullReport}</span></Reveal>
            <Reveal delay={0.06}>
              <span className="mono text-oxide">{tr('Most requested', 'सर्वाधिक अनुरोधित')}</span>
              <h3 className="display">{primary.name}</h3>
              <p className="lead" style={{ maxWidth: 630 }}>{primary.desc}</p>
              <ul className="service-points">
                {primary.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={0.12} className="service-aside">
              <div className="service-price">₹{PRICE.fullReport}</div>
              <span className="mono-sm text-muted">{tr('One-time payment', 'एक बार का भुगतान')}</span>
              <PaymentButton linkKey="fullReport" className="btn btn-oxide btn-lg">
                {primary.cta}
              </PaymentButton>
              <Link to="/kundli" className="link-arrow">
                {tr('See free preview first', 'पहले मुफ़्त झलक देखें')} <ArrowUpRight size={13} />
              </Link>
            </Reveal>
          </div>

          {others.map(({ key, data, num }) => (
            <div className="service-line" key={key}>
              <Reveal><span className="feature-index">{num}</span></Reveal>
              <Reveal delay={0.06}>
                <h3 className="display">{data.name}</h3>
                <p className="lead" style={{ maxWidth: 630 }}>{data.desc}</p>
              </Reveal>
              <Reveal delay={0.12} className="service-aside">
                <div className="service-price" style={{ fontSize: 28 }}>{data.price}</div>
                <PaymentButton linkKey={key} className="btn btn-outline">
                  {data.cta}
                </PaymentButton>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-bright)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="mono text-oxide">{t.services.includedEyebrow}</div>
              <h2 className="display section-title mt-16">{t.services.includedTitle}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead">{t.services.includedBody}</p>
              <div className="process-grid mt-32">
                {t.services.process.map((step) => (
                  <div className="process-step" key={step.num}>
                    <span className="mono">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p style={{ fontSize: 13, color: 'var(--muted)' }}>{step.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="mono text-oxide">{t.services.processEyebrow}</div>
            <h2 className="display section-title mt-16">{t.services.faqTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            {t.services.faqs.map((faq, i) => (
              <div className="faq-item" key={faq.q}>
                <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  <span>{faq.q}</span>
                  {openFaq === i ? <Minus size={18} strokeWidth={1.3} /> : <Plus size={18} strokeWidth={1.3} />}
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <div className="mt-32">
              <Link to="/kundli" className="btn btn-oxide btn-lg">
                <span>{tr('Cast your free Kundli', 'मुफ़्त कुंडली बनाएँ')}</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
