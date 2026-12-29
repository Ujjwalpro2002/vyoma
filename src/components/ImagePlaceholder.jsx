import { useLanguage } from '../i18n/LanguageContext'

/**
 * Renders a configured image if `src` is set in src/config.js,
 * otherwise an intentional architectural placeholder frame.
 */
export default function ImagePlaceholder({
  src,
  caption,
  dark = false,
  hint,
  className = '',
}) {
  const { t } = useLanguage()
  return (
    <div className={`img-frame ${dark ? 'dark' : ''} ${className}`}>
      {src ? (
        <img src={src} alt={caption || t.common.imagePlaceholder} loading="lazy" />
      ) : (
        <div className="img-placeholder">
          <svg className="img-placeholder-glyph" viewBox="0 0 60 60" fill="none" aria-hidden="true">
            <circle cx="30" cy="30" r="22" stroke="currentColor" strokeWidth="0.9" />
            <ellipse cx="30" cy="30" rx="22" ry="8" transform="rotate(-30 30 30)" stroke="#B34A33" strokeWidth="1" />
            <line x1="30" y1="2" x2="30" y2="58" stroke="currentColor" strokeWidth="0.6" opacity="0.55" />
            <line x1="2" y1="30" x2="58" y2="30" stroke="currentColor" strokeWidth="0.6" opacity="0.55" />
          </svg>
          <span className="mono-sm">{t.common.imagePlaceholder}</span>
          <span className="mono-sm" style={{ opacity: 0.6 }}>
            {hint || t.common.replaceImage}
          </span>
        </div>
      )}
    </div>
  )
}
