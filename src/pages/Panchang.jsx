import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, RotateCcw } from 'lucide-react'
import { CITIES, DEFAULT_CITY } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { fetchPanchang } from '../lib/astroApi'
import { formatDateDisplay, formatTimeShort, localizeNakshatra, localizeTithi } from '../lib/astroCalc'
import Reveal from '../components/Reveal'

const CHOG_HI = {
  Amrit: 'अमृत', Labh: 'लाभ', Shubh: 'शुभ', Char: 'चर',
  Rog: 'रोग', Udveg: 'उद्वेग', Kaal: 'काल',
}

const CHOG_QUALITY = {
  Amrit: 'good', Labh: 'good', Shubh: 'good',
  Rog: 'bad', Udveg: 'bad', Kaal: 'bad',
  Char: 'neutral',
}

const CHOG_NOTES = {
  en: {
    Amrit: 'Amrit — traditionally regarded as a favourable interval for beginnings and ceremonies.',
    Labh: 'Labh — associated with gain and productive effort.',
    Shubh: 'Shubh — considered an auspicious window for commitments and undertakings.',
    Char: 'Char — a movable, mixed interval; suited to travel and routine work.',
    Rog: 'Rog — traditionally avoided for new beginnings; suitable for routine duties.',
    Udveg: 'Udveg — associated with restlessness; best for ordinary tasks.',
    Kaal: 'Kaal — a restrictive window in the traditional almanac.',
  },
  hi: {
    Amrit: 'अमृत — आरंभ और संस्कारों के लिए परंपरागत रूप से शुभ माना जाता है।',
    Labh: 'लाभ — लाभ और सार्थक प्रयास से जुड़ा खंड।',
    Shubh: 'शुभ — प्रतिबद्धता व नए कार्यों के लिए अनुकूल काल।',
    Char: 'चर — मिश्रित, गतिशील खंड; यात्रा व नित्य कार्य के लिए उपयुक्त।',
    Rog: 'रोग — नए आरंभ से परिहार; नित्य कर्तव्यों के लिए ठीक।',
    Udveg: 'उद्वेग — अशांति से जुड़ा; सामान्य कार्यों के लिए उपयुक्त।',
    Kaal: 'काल — पारंपरिक पंचांग में परिहार्य खंड।',
  },
}

function localToday() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function addDays(iso, delta) {
  const d = new Date(`${iso}T12:00:00`)
  d.setDate(d.getDate() + delta)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function pickTime(obj, fallbackStart, fallbackEnd) {
  const s = obj?.starts_at || obj?.start || fallbackStart
  const e = obj?.ends_at || obj?.end || fallbackEnd
  return `${formatTimeShort(s)} – ${formatTimeShort(e)}`
}

export default function Panchang() {
  const { t, lang, tr } = useLanguage()
  const [cityId, setCityId] = useState(DEFAULT_CITY.id)
  const [date, setDate] = useState(localToday())
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedChog, setSelectedChog] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const city = CITIES.find((c) => c.id === cityId) || DEFAULT_CITY

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')
    setSelectedChog(null)
    fetchPanchang(date, city)
      .then((res) => {
        if (!alive) return
        setData(res)
        setLoading(false)
      })
      .catch(() => {
        if (!alive) return
        setError(t.panchang.error)
        setLoading(false)
      })
    return () => { alive = false }
  }, [date, cityId, reloadKey, t.panchang.error])

  const p = data?.panchang || {}
  const summary = p.summary || {}
  const times = data?.times
  const chog = p.choghadiya || {}
  const chogList = Object.entries(chog).map(([key, val]) => ({ key, ...val }))
  const dayChog = chogList.slice(0, 8)
  const nightChog = chogList.slice(8, 16)
  const tithi = p.tithi || summary.tithi || {}
  const nakshatra = p.nakshatra || summary.nakshatra || {}
  const yoga = p.yoga?.['1'] || Object.values(p.yoga || {})[0] || {}
  const karana = p.karana?.['1'] || Object.values(p.karana || {})[0] || {}
  const weekday = p.weekday?.weekday_name || summary.weekday?.weekday_name || '—'
  const lunarMonth = summary.lunar_month?.lunar_month_full_name || '—'
  const ritu = summary.ritu?.name || '—'
  const ayana = summary.aayanam || '—'
  const saka = summary.year?.saka_salivahana_number
  const vikram = summary.year?.vikram_chaitradi_number

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="mono" style={{ color: 'var(--oxide)' }}>{t.panchang.eyebrow}</div>
          <h1 className="display">{t.panchang.title}</h1>
          <p className="lead">{t.panchang.subtitle}</p>
          <div className="page-hero-meta">
            <span className="badge badge-free">{t.panchang.freeBadge}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Toolbar */}
          <Reveal>
            <div className="toolbar">
              <div className="field">
                <label htmlFor="p-city"><MapPin size={12} /> {t.panchang.location}</label>
                <select id="p-city" value={cityId} onChange={(e) => setCityId(e.target.value)}>
                  {CITIES.map((c) => (
                    <option key={c.id} value={c.id}>{tr(c.en, c.hi)}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="p-date"><CalendarDays size={12} /> {t.panchang.date}</label>
                <input id="p-date" type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} />
              </div>
              <div className="field">
                <label>&nbsp;</label>
                <div className="date-nav">
                  <button type="button" className="icon-btn" onClick={() => setDate((d) => addDays(d, -1))} aria-label={t.common.previous}>
                    <ChevronLeft size={16} strokeWidth={1.5} />
                  </button>
                  <button type="button" className="icon-btn" onClick={() => setDate(localToday())} aria-label={t.common.today} title={t.common.today}>
                    <span className="mono-sm">{t.common.today}</span>
                  </button>
                  <button type="button" className="icon-btn" onClick={() => setDate((d) => addDays(d, 1))} aria-label={t.common.next}>
                    <ChevronRight size={16} strokeWidth={1.5} />
                  </button>
                  <button type="button" className="icon-btn" onClick={() => setReloadKey((k) => k + 1)} aria-label={t.common.refresh}>
                    <RotateCcw size={14} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {loading && (
            <div className="center-state">
              <div className="spinner" />
              <span className="mono text-oxide">{t.panchang.loading}</span>
            </div>
          )}

          {!loading && error && (
            <div className="center-state">
              <p className="display" style={{ fontSize: 32 }}>{error}</p>
              <button type="button" className="btn mt-24" onClick={() => setReloadKey((k) => k + 1)}>
                <span>{t.common.retry}</span>
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {!loading && !error && data && (
              <motion.div
                key={`${date}-${cityId}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="panchang-banner">
                  <div>
                    <span className="mono" style={{ color: 'var(--oxide)' }}>
                      {tr(city.en, city.hi)} · {date}
                    </span>
                    <h2 className="display">{formatDateDisplay(date, lang)}</h2>
                    <span className="mono-sm" style={{ color: 'rgba(241,237,228,0.55)' }}>
                      {weekday} · {lunarMonth}
                    </span>
                  </div>
                  <div className="banner-facts">
                    <div className="banner-fact">
                      <span className="mono-sm" style={{ color: 'rgba(241,237,228,0.5)' }}>{t.panchang.ritu}</span>
                      <strong>{ritu}</strong>
                    </div>
                    <div className="banner-fact">
                      <span className="mono-sm" style={{ color: 'rgba(241,237,228,0.5)' }}>{t.panchang.ayana}</span>
                      <strong>{ayana}</strong>
                    </div>
                  </div>
                </div>

                {/* Five limbs */}
                <div className="mono text-oxide mb-16">{t.panchang.fiveLimbs}</div>
                <div className="panchang-grid">
                  <div className="panga-cell">
                    <span className="mono">01 / {t.panchang.vara}</span>
                    <strong>{weekday}</strong>
                    <small>{tr('Civil & Vedic weekday', 'वार एवं वैदिक वार')}</small>
                  </div>
                  <div className="panga-cell">
                    <span className="mono">02 / {t.panchang.tithi}</span>
                    <strong>{localizeTithi(tithi.name, lang)}</strong>
                    <small>
                      {tithi.paksha ? `${lang === 'hi' ? (tithi.paksha === 'shukla' ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष') : `${tithi.paksha} paksha`} · ` : ''}
                      {t.panchang.ends} {formatTimeShort(tithi.completes_at)}
                    </small>
                  </div>
                  <div className="panga-cell">
                    <span className="mono">03 / {t.panchang.nakshatra}</span>
                    <strong>{localizeNakshatra(nakshatra.name, lang)}</strong>
                    <small>{t.panchang.ends} {formatTimeShort(nakshatra.ends_at)}</small>
                  </div>
                  <div className="panga-cell">
                    <span className="mono">04 / {t.panchang.yoga}</span>
                    <strong>{yoga.name || '—'}</strong>
                    <small>{t.panchang.ends} {formatTimeShort(yoga.completion)}</small>
                  </div>
                  <div className="panga-cell">
                    <span className="mono">05 / {t.panchang.karana}</span>
                    <strong>{karana.name || '—'}</strong>
                    <small>{t.panchang.ends} {formatTimeShort(karana.completion)}</small>
                  </div>
                </div>

                {/* Sun & Moon / Auspicious / Avoid */}
                <div className="info-columns">
                  <div className="info-card">
                    <span className="mono text-oxide">01 / {t.panchang.sunMoon}</span>
                    <h3 className="mt-16">{tr('Rise & set', 'उदय एवं अस्त')}</h3>
                    <div className="data-row"><span>{t.panchang.sunrise}</span><strong>{formatTimeShort(summary.sun_rise || times?.sun?.events?.sunrise)}</strong></div>
                    <div className="data-row"><span>{t.panchang.sunset}</span><strong>{formatTimeShort(summary.sun_set || times?.sun?.events?.sunset)}</strong></div>
                    <div className="data-row"><span>{t.panchang.moonrise}</span><strong>{formatTimeShort(times?.moon?.moonrise)}</strong></div>
                    <div className="data-row"><span>{t.panchang.moonset}</span><strong>{formatTimeShort(times?.moon?.moonset)}</strong></div>
                    {times?.moon?.phase_description && (
                      <div className="data-row"><span>{t.panchang.moonPhase}</span><strong>{times.moon.phase_description}</strong></div>
                    )}
                  </div>

                  <div className="info-card">
                    <span className="mono text-oxide">02 / {t.panchang.auspicious}</span>
                    <h3 className="mt-16">{tr('Favourable intervals', 'शुभ काल')}</h3>
                    <div className="window-row"><strong>{t.panchang.brahma}</strong><span className="time">{pickTime(p.brahma_muhurat)}</span></div>
                    <div className="window-row"><strong>{t.panchang.abhijit}</strong><span className="time">{pickTime(p.abhijit)}</span></div>
                    {p.amrit_kaal && (
                      <div className="window-row"><strong>{t.panchang.amrit}</strong><span className="time">{pickTime(p.amrit_kaal)}</span></div>
                    )}
                  </div>

                  <div className="info-card">
                    <span className="mono text-oxide">03 / {t.panchang.avoid}</span>
                    <h3 className="mt-16">{tr('Restricted intervals', 'परिहार्य काल')}</h3>
                    <div className="window-row"><strong>{t.panchang.rahu}</strong><span className="time">{pickTime(p.rahu_kalam)}</span></div>
                    <div className="window-row"><strong>{t.panchang.yama}</strong><span className="time">{pickTime(p.yama_gandam)}</span></div>
                    <div className="window-row"><strong>{t.panchang.gulika}</strong><span className="time">{pickTime(p.gulika_kalam)}</span></div>
                  </div>
                </div>

                {/* Calendar metadata */}
                <div className="info-card mb-32">
                  <span className="mono text-oxide">{t.panchang.calendar}</span>
                  <div className="info-columns" style={{ margin: '22px 0 0', gap: 24 }}>
                    <div className="data-row"><span>{t.panchang.lunarMonth}</span><strong>{lunarMonth}</strong></div>
                    <div className="data-row"><span>{t.panchang.saka}</span><strong>{saka ? `${saka} ${summary.year?.saka_salivahana_year_name || ''}` : '—'}</strong></div>
                    <div className="data-row"><span>{t.panchang.vikram}</span><strong>{vikram ? `${vikram} ${summary.year?.vikram_chaitradi_year_name || ''}` : '—'}</strong></div>
                  </div>
                </div>

                {/* Choghadiya */}
                <div className="choghadiya-wrap">
                  <span className="mono text-oxide">{t.panchang.choghadiya}</span>
                  <p className="lead mt-16" style={{ fontSize: 14 }}>{t.panchang.choghadiyaSub}</p>

                  {[
                    { label: t.panchang.day, items: dayChog },
                    { label: t.panchang.night, items: nightChog },
                  ].map((group) => (
                    <div key={group.label}>
                      <div className="choghadiya-group-title mono">{group.label}</div>
                      <div className="choghadiya-grid">
                        {group.items.map((slot) => {
                          const quality = CHOG_QUALITY[slot.name] || 'neutral'
                          const isSelected = selectedChog?.name === slot.name && selectedChog?.starts_at === slot.starts_at
                          return (
                            <button
                              type="button"
                              key={slot.key}
                              className={`chog-slot ${quality} ${isSelected ? 'selected' : ''}`}
                              onClick={() => setSelectedChog(slot)}
                            >
                              <span className="name">{lang === 'hi' ? CHOG_HI[slot.name] || slot.name : slot.name}</span>
                              <span className="time">{formatTimeShort(slot.starts_at)} – {formatTimeShort(slot.ends_at)}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}

                  {selectedChog ? (
                    <div className="slot-readout">
                      <strong className="mono-sm text-oxide">{selectedChog.name} · {formatTimeShort(selectedChog.starts_at)} – {formatTimeShort(selectedChog.ends_at)}</strong>
                      <div className="mt-16">{CHOG_NOTES[lang][selectedChog.name] || CHOG_NOTES.en[selectedChog.name]}</div>
                    </div>
                  ) : (
                    <div className="slot-readout mono-sm">
                      <span className="strip-dot" style={{ display: 'inline-block', marginRight: 8 }} />
                      {t.panchang.shubh} · {t.panchang.neutral} · {t.panchang.ashubh}
                    </div>
                  )}
                </div>

                <p className="mono-sm text-muted mt-24">{t.panchang.attribution}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
