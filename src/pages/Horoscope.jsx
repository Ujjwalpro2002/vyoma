import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { DEFAULT_CITY } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { fetchBirthChart, fetchHoroscope, fetchLucky } from '../lib/astroApi'
import { SIGNS, getSign } from '../lib/astroCalc'
import { loadReading } from '../lib/storage'
import Reveal from '../components/Reveal'

export default function Horoscope() {
  const { t, lang, tr } = useLanguage()
  const [sign, setSign] = useState(() => {
    const saved = loadReading()
    const moon = saved?.chart?.moon?.sign_name
    return moon || 'aries'
  })
  const [period, setPeriod] = useState('daily')
  const [reading, setReading] = useState('')
  const [lucky, setLucky] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [findDate, setFindDate] = useState('')
  const [findResult, setFindResult] = useState('')
  const [findBusy, setFindBusy] = useState(false)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')
    Promise.allSettled([
      fetchHoroscope(sign, period),
      period === 'daily' ? fetchLucky(sign) : Promise.resolve({ status: 'rejected' }),
    ]).then(([h, l]) => {
      if (!alive) return
      if (h.status === 'fulfilled') {
        setReading(h.value?.data?.horoscope || '')
      } else {
        setError(t.horoscope.error)
        setReading('')
      }
      setLucky(l.status === 'fulfilled' ? l.value?.data : null)
      setLoading(false)
    })
    return () => { alive = false }
  }, [sign, period, t.horoscope.error])

  const locateMoon = async (e) => {
    e.preventDefault()
    if (!findDate) return
    setFindBusy(true)
    setFindResult('')
    try {
      const chart = await fetchBirthChart({ date: findDate, time: '12:00', city: DEFAULT_CITY })
      const name = chart.moon.sign_name
      setSign(name)
      const found = getSign(chart.moon.sign)
      setFindResult(tr(`${found.en} · ${chart.nakshatra.en} nakshatra`, `${found.hi} · ${chart.nakshatra.hi} नक्षत्र`))
    } catch {
      setFindResult(tr('Could not calculate right now. Please try again.', 'अभी गणना नहीं हो सकी। कृपया पुनः प्रयास करें।'))
    } finally {
      setFindBusy(false)
    }
  }

  const currentSign = SIGNS.find((s) => s.en.toLowerCase() === sign.toLowerCase()) || SIGNS[0]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="mono" style={{ color: 'var(--oxide)' }}>{t.horoscope.eyebrow}</div>
          <h1 className="display">{t.horoscope.title}</h1>
          <p className="lead">{t.horoscope.subtitle}</p>
          <div className="page-hero-meta">
            <span className="badge badge-free">{t.horoscope.freeBadge}</span>
            <span className="mono-sm text-muted">{t.horoscope.pickSign}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
              <div className="mono text-oxide">{t.horoscope.pickSign}</div>
              <div className="tab-row" role="tablist">
                {['daily', 'weekly', 'monthly'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="tab"
                    aria-selected={period === p}
                    className={period === p ? 'active' : ''}
                    onClick={() => setPeriod(p)}
                  >
                    {t.horoscope[p]}
                  </button>
                ))}
              </div>
            </div>

            <div className="sign-grid">
              {SIGNS.map((s) => (
                <button
                  type="button"
                  key={s.en}
                  className={`sign-card ${sign.toLowerCase() === s.en.toLowerCase() ? 'active' : ''}`}
                  onClick={() => setSign(s.en.toLowerCase())}
                >
                  <span className="sign-glyph" aria-hidden="true">{s.glyph}</span>
                  <span className="sign-name">{lang === 'hi' ? s.hi : s.en}</span>
                  <span className="mono-sm" style={{ opacity: 0.6 }}>{lang === 'hi' ? s.elementHi : s.element}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div key="loading" className="center-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="spinner" />
                <span className="mono text-oxide">{t.common.loading}</span>
              </motion.div>
            ) : error ? (
              <motion.div key="err" className="center-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="display" style={{ fontSize: 30 }}>{error}</p>
              </motion.div>
            ) : (
              <motion.div
                key={`${sign}-${period}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="reading-card"
              >
                <div>
                  <span className="mono text-oxide">
                    {lang === 'hi' ? currentSign.hi : currentSign.en} · {t.horoscope[period]}
                  </span>
                  <p className="reading-body mt-24">{reading}</p>
                  <div className="mono-sm text-muted mt-32">
                    {lang === 'hi' && t.common.readingInEnglish}
                    {lang === 'en' && t.horoscope.attribution}
                  </div>
                </div>
                <div className="reading-aside">
                  <div>
                    <div className="mono-sm text-muted">{t.horoscope.period}</div>
                    <div className="display" style={{ fontSize: 30, marginTop: 6 }}>
                      {lang === 'hi' ? currentSign.hi : currentSign.en}
                    </div>
                    <div className="mono-sm text-oxide mt-16">{lang === 'hi' ? currentSign.elementHi : currentSign.element}</div>
                  </div>
                  {lucky && (
                    <>
                      <div className="hairline" />
                      <div>
                        <div className="mono-sm text-muted">{t.horoscope.luckyNumber}</div>
                        <div className="display" style={{ fontSize: 34 }}>{lucky.lucky_numbers?.[0] ?? '—'}</div>
                      </div>
                      <div>
                        <div className="mono-sm text-muted">{t.horoscope.luckyColor}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
                          <span style={{ width: 14, height: 14, background: lucky.lucky_color?.hex || 'var(--oxide)', display: 'inline-block', border: '1px solid var(--line-strong)' }} />
                          <span>{lucky.lucky_color?.name || '—'}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Moon sign locator — free interactive tool */}
          <Reveal delay={0.1}>
            <div className="split mt-48" style={{ paddingTop: 56, borderTop: '1px solid var(--line)' }}>
              <div>
                <div className="numbered-index">FREE TOOL</div>
                <h2 className="display" style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}>
                  {t.horoscope.findMoonTitle}
                </h2>
                <p className="lead mt-16">{t.horoscope.findMoonBody}</p>
              </div>
              <div className="form-panel">
                <form onSubmit={locateMoon}>
                  <div className="field">
                    <label htmlFor="moon-dob">{t.kundli.dob}</label>
                    <input
                      id="moon-dob"
                      type="date"
                      max={new Date().toISOString().slice(0, 10)}
                      value={findDate}
                      onChange={(e) => setFindDate(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-oxide mt-24" disabled={findBusy}>
                    <span>{findBusy ? t.common.loading : t.horoscope.findMoonBtn}</span>
                    <ArrowUpRight size={14} />
                  </button>
                  {findResult && (
                    <div className="mt-24" style={{ borderLeft: '2px solid var(--oxide)', paddingLeft: 16 }}>
                      <div className="mono-sm text-oxide">{tr('Your Moon sign', 'आपकी चंद्र राशि')}</div>
                      <div className="display" style={{ fontSize: 32, marginTop: 4 }}>{findResult}</div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
