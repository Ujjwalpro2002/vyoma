import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { DEFAULT_CITY, IMAGES } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { fetchTodayAlmanac } from '../lib/astroApi'
import { localizeNakshatra, localizeTithi } from '../lib/astroCalc'
import Reveal from '../components/Reveal'
import ImagePlaceholder from '../components/ImagePlaceholder'
import OrbitDiagram from '../components/OrbitDiagram'

export default function Home() {
  const { t, lang } = useLanguage()
  const [almanac, setAlmanac] = useState(null)

  useEffect(() => {
    let alive = true
    fetchTodayAlmanac(DEFAULT_CITY)
      .then((data) => alive && setAlmanac(data))
      .catch(() => {})
    return () => { alive = false }
  }, [])

  return (
    <>
      {/* ---------------- Hero (light, CTA above the fold) ---------------- */}
      <section className="hero">
        <div className="hero-grid-lines" />
        <OrbitDiagram />
        <div className="container hero-inner">
          <div className="hero-copy">
            <motion.div
              className="mono hero-eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {t.hero.eyebrow}
            </motion.div>

            <h1 className="display hero-title">
              <span className="line">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {t.hero.line1}
                </motion.span>
              </span>
              <span className="line">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="em-oxide"
                >
                  {t.hero.lineItalic}
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="hero-brief"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
            >
              {t.hero.body}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44 }}
            >
              <Link to="/kundli" className="btn btn-oxide btn-lg">
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight size={16} strokeWidth={2} />
              </Link>
              <Link to="/panchang" className="btn btn-outline btn-lg">
                <span>{t.hero.ctaSecondary}</span>
              </Link>
            </motion.div>

            <motion.div
              className="hero-trust"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="mono-sm">{t.hero.trustLine}</span>
              <span className="hero-almanac-inline">
                <span className="mono-sm text-oxide">{t.hero.livePrefix}</span>
                <strong>{almanac ? localizeTithi(almanac.tithi, lang) : '—'}</strong>
                <span className="strip-dot" />
                <strong>{almanac ? localizeNakshatra(almanac.nakshatra, lang) : '—'}</strong>
              </span>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-frame-wrap">
              <div className="hero-frame">
                <ImagePlaceholder
                  src={IMAGES.heroPortrait}
                  caption={t.hero.frameCaption}
                  hint={t.hero.frameHint}
                />
              </div>
              <div className="img-frame-caption mono-sm">
                <span>{t.hero.frameCaption}</span>
                <span>{t.hero.emblemCaption}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hero-scroll mono-sm">
          <span>{t.hero.scroll}</span>
          <ArrowDown size={13} strokeWidth={1.8} />
        </div>
      </section>

      {/* ---------------- Strip ---------------- */}
      <div className="strip">
        <div className="container strip-inner">
          {t.home.strip.map((item) => (
            <span className="strip-item mono-sm" key={item}>
              <span className="strip-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ---------------- Method ---------------- */}
      <section className="section">
        <div className="container split">
          <Reveal className="split-left-label">
            <div className="numbered-index">{t.home.introEyebrow}</div>
            <h2 className="display section-title">
              {lang === 'hi' ? t.home.introTitle : <>Astrology as a discipline of <em>observation</em>, not spectacle.</>}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lead">{t.home.introBody}</p>
            <div className="stat-row">
              {t.home.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span className="mono-sm">{s.label}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="link-arrow mt-32">
              {t.home.introLink} <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Feature rows ---------------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="feature-row">
            <Reveal><div className="feature-index">02 / FREE PREVIEW</div></Reveal>
            <Reveal delay={0.08}>
              <h2 className="display feature-title">{t.home.kundliTitle}</h2>
              <p className="lead" style={{ maxWidth: 620 }}>{t.home.kundliBody}</p>
            </Reveal>
            <Reveal delay={0.16} className="feature-side">
              <span className="badge badge-free">{t.common.free}</span>
              <Link to="/kundli" className="btn btn-oxide">
                <span>{t.home.kundliCta}</span>
                <ArrowUpRight size={15} strokeWidth={2} />
              </Link>
            </Reveal>
          </div>

          <div className="feature-row">
            <Reveal><div className="feature-index">03 / ALMANAC</div></Reveal>
            <Reveal delay={0.08}>
              <h2 className="display feature-title">{t.home.panchangTitle}</h2>
              <p className="lead" style={{ maxWidth: 620 }}>{t.home.panchangBody}</p>
            </Reveal>
            <Reveal delay={0.16} className="feature-side">
              <span className="badge badge-free">{t.common.free}</span>
              <Link to="/panchang" className="btn btn-outline">
                <span>{t.home.panchangCta}</span>
                <ArrowUpRight size={15} strokeWidth={2} />
              </Link>
            </Reveal>
          </div>

          <div className="feature-row">
            <Reveal><div className="feature-index">04 / REPORTS</div></Reveal>
            <Reveal delay={0.08}>
              <h2 className="display feature-title">{t.home.serviceTitle}</h2>
              <p className="lead" style={{ maxWidth: 620 }}>{t.home.serviceBody}</p>
            </Reveal>
            <Reveal delay={0.16} className="feature-side">
              <span className="badge">₹299</span>
              <Link to="/services" className="btn">
                <span>{t.home.serviceCta}</span>
                <ArrowUpRight size={15} strokeWidth={2} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Closing CTA band ---------------- */}
      <section className="section section-dark">
        <div className="container split">
          <Reveal>
            <div className="mono" style={{ color: '#e58a70' }}>VYOMA · {lang === 'hi' ? 'वैदिक ज्योतिष' : 'VEDIC ASTROLOGY'}</div>
            <h2 className="display section-title mt-24">
              {lang === 'hi' ? 'आकाश को समझें, अनुमान नहीं।' : <>Begin with the sky.<br /><em>Decide with clarity.</em></>}
            </h2>
          </Reveal>
          <Reveal delay={0.12} style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end' }}>
            <Link to="/kundli" className="btn btn-light btn-lg">
              <span>{t.hero.ctaPrimary}</span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
            <Link to="/panchang" className="btn btn-light-outline btn-lg">
              <span>{t.hero.ctaSecondary}</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
