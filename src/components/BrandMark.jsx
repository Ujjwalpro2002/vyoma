import { IMAGES } from '../config'

/** Rectangular logo frame. Drop your logo into public/images/ and set IMAGES.logo in src/config.js. */
export default function BrandMark({ className = 'logo-frame', title = 'Vyoma logo' }) {
  return (
    <span className={className} role="img" aria-label={title} title={title}>
      {IMAGES.logo ? (
        <img src={IMAGES.logo} alt={title} className="logo-image" />
      ) : (
        <svg viewBox="0 0 56 36" fill="none" aria-hidden="true" className="logo-placeholder-svg">
          <line x1="28" y1="1" x2="28" y2="35" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
          <line x1="1" y1="18" x2="55" y2="18" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
          <ellipse cx="28" cy="18" rx="22" ry="7.5" transform="rotate(-24 28 18)" stroke="#B34A33" strokeWidth="1.1" />
          <path d="M28 11.5 L29.6 16.4 L34.5 18 L29.6 19.6 L28 24.5 L26.4 19.6 L21.5 18 L26.4 16.4 Z" fill="#B34A33" />
          <path d="M3 3h7M3 3v7M53 3h-7M53 3v7M3 33h7M3 33v-7M53 33h-7M53 33v-7" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      )}
    </span>
  )
}
