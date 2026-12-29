import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check, Lock, RefreshCcw } from 'lucide-react'
import { CITIES, DEFAULT_CITY, PRICE } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { fetchBirthChart, postToFormspree } from '../lib/astroApi'
import { getHouseInsight, getSign } from '../lib/astroCalc'
import { clearReading, loadReading, saveReading } from '../lib/storage'
import KundliChart from '../components/KundliChart'
import PaymentButton from '../components/PaymentButton'
import Reveal from '../components/Reveal'

const initialForm = {
  name: '',
  dob: '',
  time: '12:00',
  email: '',
  phone: '',
  place: DEFAULT_CITY.id,
  gender: '',
}

export default function Kundli() {
  const { t, lang, tr } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [stage, setStage] = useState('idle') // idle | sending | computing | done
  const [error, setError] = useState('')
  const [saveWarning, setSaveWarning] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const saved = loadReading()
    if (saved?.chart?.raw) setResult(saved)
  }, [])

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.dob || !form.email.trim()) {
      setError(t.kundli.errors.required)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError(t.kundli.errors.email)
      return
    }
    if (form.phone.trim() && !/^[+\d][\d\s\-()]{6,16}$/.test(form.phone.trim())) {
      setError(t.kundli.errors.phone)
      return
    }
    const birthDate = new Date(`${form.dob}T12:00:00`)
    if (Number.isNaN(birthDate.getTime()) || form.dob > new Date().toISOString().slice(0, 10)) {
      setError(t.kundli.errors.date)
      return
    }

    const city = CITIES.find((c) => c.id === form.place) || DEFAULT_CITY
    const time = form.time || '12:00'
    const payload = {
      name: form.name.trim(),
      date_of_birth: form.dob,
      time_of_birth: time,
      place_of_birth: tr(city.en, city.hi),
      email: form.email.trim(),
      phone_number: form.phone.trim() || 'Not provided',
      gender: form.gender || 'Not specified',
      language: lang,
      source: 'Vyoma Free Kundli Preview',
      submitted_at: new Date().toISOString(),
    }

    setError('')
    setSaveWarning('')
    setStage('sending')

    const [formspreeResult, chartResult] = await Promise.allSettled([
      postToFormspree(payload),
      fetchBirthChart({ date: form.dob, time, city }).then((chart) => {
        setStage('computing')
        return chart
      }),
    ])

    if (formspreeResult.status === 'rejected') {
      setSaveWarning(tr('Your details could not be recorded on our desk right now, but your preview is ready.', 'आपका विवरण अभी कार्यालय में दर्ज नहीं हो सका, पर आपकी झलक तैयार है।'))
    }

    if (chartResult.status === 'rejected') {
      setStage('idle')
      setError(t.kundli.errors.generic)
      return
    }

    const built = {
      input: { ...payload, city },
      chart: chartResult.value,
    }
    saveReading(built)
    setResult(built)
    setStage('done')
  }

  const reset = () => {
    clearReading()
    setResult(null)
    setForm(initialForm)
    setStage('idle')
    setError('')
    setSaveWarning('')
    window.scrollTo({ top: 180, behavior: 'smooth' })
  }

  const cityName = (city) => tr(city?.en || DEFAULT_CITY.en, city?.hi || DEFAULT_CITY.hi)
  const lagnaSign = result ? getSign(result.chart.ascendant.sign) : null
  const moonSign = result ? getSign(result.chart.moon.sign) : null

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="mono" style={{ color: 'var(--oxide)' }}>{t.kundli.eyebrow}</div>
          <h1 className="display">{t.kundli.title}</h1>
          <p className="lead">{t.kundli.subtitle}</p>
          <div className="page-hero-meta">
            <span className="badge">{t.common.free} · 3 {tr('details', 'विवरण')}</span>
            <span className="mono-sm" style={{ color: 'var(--fg-slate)' }}>
              Lahiri Ayanamsa · JPL DE421
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="split"
              >
                <Reveal className="split-left-label">
                  <div className="numbered-index">01 / {t.kundli.formTitle.toUpperCase()}</div>
                  <h2 className="display" style={{ fontSize: 'clamp(34px, 4vw, 56px)' }}>
                    {tr('The moment of your birth, recorded.', 'आपके जन्म का क्षण, दर्ज।')}
                  </h2>
                  <p className="lead mt-24">
                    {tr(
                      'A Vedic chart is a map of the sidereal sky at one exact moment. Your name, date of birth and email are enough to compute the first layer and record your inquiry.',
                      'वैदिक कुंडली जन्म के एक निश्चित क्षण का सिडेरियल आकाश-मानचित्र है। नाम, जन्मतिथि और ईमेल से पहली परत गणित होती है और आपकी पूछताछ दर्ज होती है।'
                    )}
                  </p>
                  <div className="hairline mt-32" />
                  <div className="mt-24 mono-sm text-muted" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <span>01 — {t.kundli.step1}</span>
                    <span>02 — {t.kundli.step2}</span>
                    <span>03 — {t.kundli.step3}</span>
                  </div>
                </Reveal>

                <div className="form-panel">
                  {stage === 'sending' || stage === 'computing' ? (
                    <div className="progress-list">
                      <div className="spinner" />
                      <div className={`progress-item ${stage === 'sending' ? 'active' : 'done'}`}>
                        <span className="progress-dot" />
                        <span>{stage === 'sending' ? t.kundli.submitting : t.kundli.step1}</span>
                        {stage === 'computing' && <Check size={14} />}
                      </div>
                      <div className={`progress-item ${stage === 'computing' ? 'active' : ''}`}>
                        <span className="progress-dot" />
                        <span>{t.kundli.computing}</span>
                      </div>
                      <div className="progress-item">
                        <span className="progress-dot" />
                        <span>{t.kundli.step3}</span>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate>
                      <div className="mono text-oxide mb-32">{t.kundli.formTitle}</div>
                      <div className="form-grid">
                        <div className="field full">
                          <label htmlFor="k-name">{t.kundli.name}</label>
                          <input
                            id="k-name"
                            type="text"
                            autoComplete="name"
                            placeholder={t.kundli.namePlaceholder}
                            value={form.name}
                            onChange={(e) => update('name', e.target.value)}
                            required
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="k-dob">{t.kundli.dob}</label>
                          <input
                            id="k-dob"
                            type="date"
                            max={new Date().toISOString().slice(0, 10)}
                            value={form.dob}
                            onChange={(e) => update('dob', e.target.value)}
                            required
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="k-time">
                            {t.kundli.time} <span className="opt">{t.common.optional}</span>
                          </label>
                          <input
                            id="k-time"
                            type="time"
                            value={form.time}
                            onChange={(e) => update('time', e.target.value)}
                          />
                        </div>

                        <div className="field full">
                          <span className="field-hint" style={{ marginTop: -4 }}>{t.kundli.timeNote}</span>
                        </div>

                        <div className="field">
                          <label htmlFor="k-email">{t.kundli.email}</label>
                          <input
                            id="k-email"
                            type="email"
                            autoComplete="email"
                            placeholder={t.kundli.emailPlaceholder}
                            value={form.email}
                            onChange={(e) => update('email', e.target.value)}
                            required
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="k-phone">
                            {t.kundli.phone} <span className="opt">{t.common.optional}</span>
                          </label>
                          <input
                            id="k-phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder={t.kundli.phonePlaceholder}
                            value={form.phone}
                            onChange={(e) => update('phone', e.target.value)}
                          />
                        </div>

                        <div className="field full">
                          <label htmlFor="k-place">{t.kundli.place}</label>
                          <select
                            id="k-place"
                            value={form.place}
                            onChange={(e) => update('place', e.target.value)}
                          >
                            {CITIES.map((c) => (
                              <option key={c.id} value={c.id}>{tr(c.en, c.hi)}</option>
                            ))}
                          </select>
                          <span className="field-hint">{t.kundli.placeNote}</span>
                        </div>

                        <div className="field full">
                          <label htmlFor="k-gender">
                            {t.kundli.gender} <span className="opt">{t.kundli.genderOptional}</span>
                          </label>
                          <select
                            id="k-gender"
                            value={form.gender}
                            onChange={(e) => update('gender', e.target.value)}
                          >
                            <option value="">{t.kundli.genderOptional}</option>
                            <option value="female">{t.kundli.female}</option>
                            <option value="male">{t.kundli.male}</option>
                            <option value="other">{t.kundli.other}</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-consent">
                        <Check size={15} strokeWidth={1.5} style={{ color: 'var(--oxide)', flex: 'none', marginTop: 3 }} />
                        <span>{t.kundli.consent}</span>
                      </div>

                      {error && <div className="form-error" role="alert">{error}</div>}
                      {saveWarning && <div className="form-error" role="status">{saveWarning}</div>}

                      <button type="submit" className="btn btn-oxide btn-lg btn-full mt-32">
                        <span>{t.kundli.submit}</span>
                        <ArrowUpRight size={15} strokeWidth={1.5} />
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="result-shell">
                  <div className="identity-strip">
                    <div>
                      <span className="mono-sm text-oxide">{t.kundli.identityLabel}</span>
                      <div className="identity-name">{result.input.name}</div>
                    </div>
                    <div className="identity-meta">
                      <div>
                        <span className="mono-sm text-muted">{t.kundli.born}</span>
                        <strong>{result.input.date_of_birth} · {result.input.time_of_birth}</strong>
                      </div>
                      <div>
                        <span className="mono-sm text-muted">{t.kundli.place}</span>
                        <strong>{cityName(result.input.city)}</strong>
                      </div>
                      <div>
                        <span className="badge badge-free"><Check size={11} /> {t.kundli.savedBadge}</span>
                      </div>
                    </div>
                  </div>

                  <div className="preview-grid">
                    <Reveal className="preview-cell">
                      <span className="mono">01 / {t.kundli.lagna}</span>
                      <div className="preview-value">{lang === 'hi' ? lagnaSign.hi : lagnaSign.en}</div>
                      <div className="preview-sub">
                        {lang === 'hi' ? lagnaSign.elementHi : lagnaSign.element} · {t.kundli.house} 1
                      </div>
                    </Reveal>
                    <Reveal delay={0.08} className="preview-cell">
                      <span className="mono">02 / {t.kundli.moonSign}</span>
                      <div className="preview-value">{lang === 'hi' ? moonSign.hi : moonSign.en}</div>
                      <div className="preview-sub">{t.kundli.house} {result.chart.moon.house} · {lang === 'hi' ? moonSign.elementHi : moonSign.element}</div>
                    </Reveal>
                    <Reveal delay={0.16} className="preview-cell">
                      <span className="mono">03 / {t.kundli.nakshatra}</span>
                      <div className="preview-value">{lang === 'hi' ? result.chart.nakshatra.hi : result.chart.nakshatra.en}</div>
                      <div className="preview-sub">{t.kundli.pada} {result.chart.nakshatra.pada} · {result.chart.nakshatra.lord}</div>
                    </Reveal>
                  </div>

                  <div className="insight-line">
                    <span className="mono text-oxide">{t.kundli.insightEyebrow}</span>
                    <p>{getHouseInsight('Moon', result.chart.moon.sign_name, result.chart.moon.house, lang)}</p>
                  </div>

                  <div className="chart-section">
                    <div>
                      <span className="mono text-oxide" style={{ display: 'block', marginBottom: 18 }}>
                        {t.kundli.chartTitle}
                      </span>
                      <KundliChart chart={result.chart} locked />
                    </div>
                    <div>
                      <h3 className="display" style={{ fontSize: 'clamp(30px, 3.4vw, 46px)', marginBottom: 18 }}>
                        {tr('The chart is drawn. Most of it is sealed.', 'चार्ट बना है। अधिकांश सील है।')}
                      </h3>
                      <p className="lead">{t.kundli.chartFoot}</p>
                      <div className="hairline mt-32" />
                      <div className="mt-24" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {[
                          tr('Lagna and Moon placements are visible above.', 'लग्न व चंद्र की स्थिति ऊपर दिखाई गई है।'),
                          tr('Your birth nakshatra and pada are computed from the exact Moon longitude.', 'जन्म नक्षत्र व पद चंद्र की सटीक दीर्घांश से गणित हैं।'),
                          tr('The remaining seven planets, houses, yogas and dashas are in the full report.', 'शेष सात ग्रह, भाव, योग और दशाएँ पूर्ण रिपोर्ट में हैं।'),
                        ].map((line) => (
                          <div key={line} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 13, color: 'var(--muted)' }}>
                            <span className="strip-dot" style={{ marginTop: 7, flex: 'none' }} />
                            <span>{line}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: 'clamp(28px, 4vw, 56px)' }}>
                    <div className="mono text-oxide">{t.kundli.lockedEyebrow}</div>
                    <h2 className="display" style={{ fontSize: 'clamp(34px, 4vw, 56px)', margin: '14px 0 10px' }}>
                      {t.kundli.lockedTitle}
                    </h2>
                    <p className="lead mb-32" style={{ maxWidth: 620 }}>{t.kundli.lockedSub}</p>

                    <div className="locked-list">
                      {t.kundli.lockedItems.map((item, i) => (
                        <div className="locked-item" key={item.title}>
                          <div className="locked-icon"><Lock size={14} strokeWidth={1.5} /></div>
                          <div className="locked-text">
                            <div className="mono-sm text-muted">0{i + 1} · {t.common.locked}</div>
                            <h4>{item.title}</h4>
                            <p className="blur-line" aria-hidden="true">{item.blurb} {item.blurb}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="unlock-box">
                    <div>
                      <span className="mono" style={{ color: 'var(--oxide)' }}>{t.kundli.unlockEyebrow}</span>
                      <h3 className="display">{t.kundli.unlockTitle}</h3>
                      <p className="lead" style={{ maxWidth: 520 }}>{t.kundli.unlockBody}</p>
                      <div className="mono-sm mt-24" style={{ color: 'var(--inverse-muted)' }}>
                        {t.kundli.localNote}
                      </div>
                    </div>
                    <div className="unlock-side">
                      <span className="mono-sm" style={{ color: 'var(--oxide)' }}>{t.kundli.unlockPrice}</span>
                      <div className="price-tag">₹{PRICE.fullReport}</div>
                      <PaymentButton linkKey="fullReport" className="btn btn-oxide btn-lg btn-full">
                        {t.kundli.unlockBtn}
                      </PaymentButton>
                      <span className="mono-sm" style={{ color: 'var(--inverse-muted)' }}>
                        {t.kundli.unlockNote}
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }} className="mt-32">
                  <button type="button" className="link-arrow" onClick={reset} style={{ background: 'none', border: 0, borderBottom: '1px solid currentColor', paddingBottom: 4 }}>
                    <RefreshCcw size={13} /> {t.kundli.newReading}
                  </button>
                  <span className="mono-sm text-muted">Lahiri Ayanamsa · Whole-sign houses</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
