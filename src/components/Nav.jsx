import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { BRAND } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import BrandMark from './BrandMark'

const DARK_HERO_ROUTES = ['/', '/kundli', '/services']

export default function Nav() {
  const { t, lang, setLang } = useLanguage()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [onDark, setOnDark] = useState(DARK_HERO_ROUTES.includes(location.pathname))

  useEffect(() => {
    setMenuOpen(false)
    const isDarkRoute = DARK_HERO_ROUTES.includes(location.pathname)
    const update = () => {
      const threshold = location.pathname === '/' ? window.innerHeight - 160 : 260
      setOnDark(isDarkRoute && window.scrollY < threshold)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [location.pathname])

  const links = [
    { to: '/kundli', label: t.nav.kundli },
    { to: '/panchang', label: t.nav.panchang },
    { to: '/horoscope', label: t.nav.horoscope },
    { to: '/services', label: t.nav.services },
    { to: '/about', label: t.nav.about },
  ]

  return (
    <>
      <header className={`site-header ${onDark ? 'on-dark' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label={BRAND.name}>
            <BrandMark />
            <span className="brand-word">
              <span className="brand-name">{BRAND.name}</span>
              <span className="brand-sub">{BRAND.devanagari} · JYOTISH</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-toggle" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'hi' ? 'active' : ''}
                onClick={() => setLang('hi')}
                aria-pressed={lang === 'hi'}
              >
                हिं
              </button>
            </div>

            <Link to="/kundli" className="btn header-cta">
              <span>{t.nav.castFree}</span>
            </Link>

            <button
              type="button"
              className="menu-btn"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} strokeWidth={1.4} /> : <Menu size={18} strokeWidth={1.4} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            {links.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/kundli" className="btn btn-light" onClick={() => setMenuOpen(false)}>
              <span>{t.nav.castFree}</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
