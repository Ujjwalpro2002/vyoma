import { motion } from 'framer-motion'

export default function OrbitDiagram() {
  return (
    <svg className="chart-orbit" viewBox="0 0 540 540" fill="none" aria-hidden="true">
      <circle cx="270" cy="270" r="228" stroke="rgba(241,237,228,0.22)" strokeWidth="0.7" />
      <circle cx="270" cy="270" r="176" stroke="rgba(241,237,228,0.14)" strokeWidth="0.7" strokeDasharray="2 7" />
      <line x1="270" y1="18" x2="270" y2="522" stroke="rgba(241,237,228,0.14)" strokeWidth="0.6" />
      <line x1="18" y1="270" x2="522" y2="270" stroke="rgba(241,237,228,0.14)" strokeWidth="0.6" />
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '270px 270px' }}
      >
        <ellipse cx="270" cy="270" rx="228" ry="86" transform="rotate(-27 270 270)" stroke="#B34A33" strokeWidth="0.9" opacity="0.7" />
        <circle cx="270" cy="42" r="4" fill="#B34A33" />
        <circle cx="270" cy="498" r="2.5" fill="rgba(241,237,228,0.6)" />
      </motion.g>
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x1 = 270 + Math.cos(angle) * 220
        const y1 = 270 + Math.sin(angle) * 220
        const x2 = 270 + Math.cos(angle) * 236
        const y2 = 270 + Math.sin(angle) * 236
        return (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="rgba(241,237,228,0.3)"
            strokeWidth="0.8"
          />
        )
      })}
    </svg>
  )
}
