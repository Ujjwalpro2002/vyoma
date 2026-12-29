import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BRAND } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import BrandMark from './BrandMark'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <BrandMark />
              <span className="brand-word">
                <span className="brand-name">{BRAND.name}</span>
                <span className="brand-sub">{BRAND.devanagari}</span>
              </span>
            </Link>
            <p className="lead mt-24" style={{ maxWidth: 340 }}>
              {t.footer.tagline}
            </p>
          </div>

          <div className="footer-col">
            <h4 className="mono">{t.footer.explore}</h4>
            <ul>
              <li><Link to="/kundli">{t.nav.kundli}</Link></li>
              <li><Link to="/services">{t.nav.services}</Link></li>
              <li><Link to="/about">{t.nav.about}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="mono">{t.footer.tools}</h4>
            <ul>
              <li><Link to="/panchang">{t.nav.panchang}</Link></li>
              <li><Link to="/horoscope">{t.nav.horoscope}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="mono">Data &amp; Inquiry</h4>
            <p style={{ fontSize: 13, color: 'rgba(241,237,228,0.65)', lineHeight: 1.8 }}>
              {t.footer.dataCredit} · {t.footer.inquiryCredit}
            </p>
            <a
              href="https://freehoroscopeapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-24"
            >
              FreeHoroscopeAPI <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BRAND.name}. {t.common.allRights}</span>
          <span style={{ maxWidth: 620 }}>{t.footer.disclaimer}</span>
        </div>
      </div>
    </footer>
  )
}
