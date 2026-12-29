export default function BrandMark({ className = 'brand-mark', stroke = 'currentColor' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="16.5" stroke={stroke} strokeWidth="1" />
      <circle cx="20" cy="20" r="12" stroke={stroke} strokeWidth="0.6" opacity="0.55" />
      <ellipse
        cx="20"
        cy="20"
        rx="16.5"
        ry="6.2"
        transform="rotate(-27 20 20)"
        stroke="#B34A33"
        strokeWidth="1"
      />
      <line x1="20" y1="0.5" x2="20" y2="7" stroke={stroke} strokeWidth="0.8" />
      <line x1="20" y1="33" x2="20" y2="39.5" stroke={stroke} strokeWidth="0.8" />
      <line x1="0.5" y1="20" x2="7" y2="20" stroke={stroke} strokeWidth="0.8" />
      <line x1="33" y1="20" x2="39.5" y2="20" stroke={stroke} strokeWidth="0.8" />
      <path d="M20 15.8 L21.2 18.8 L24.2 20 L21.2 21.2 L20 24.2 L18.8 21.2 L15.8 20 L18.8 18.8 Z" fill="#B34A33" />
    </svg>
  )
}
