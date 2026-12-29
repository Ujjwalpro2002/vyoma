import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { SIGNS, getSign } from '../lib/astroCalc'

// 4x4 perimeter mapping, fixed signs (South Indian / Rasi chart convention)
const CELLS = [
  { sign: 1, x: 0, y: 0, lx: 42, ly: 44 },
  { sign: 2, x: 1, y: 0, lx: 137, ly: 44 },
  { sign: 3, x: 2, y: 0, lx: 232, ly: 44 },
  { sign: 4, x: 3, y: 0, lx: 327, ly: 44 },
  { sign: 5, x: 3, y: 1, lx: 327, ly: 139 },
  { sign: 6, x: 3, y: 2, lx: 327, ly: 234 },
  { sign: 7, x: 3, y: 3, lx: 327, ly: 329 },
  { sign: 8, x: 2, y: 3, lx: 232, ly: 329 },
  { sign: 9, x: 1, y: 3, lx: 137, ly: 329 },
  { sign: 10, x: 0, y: 3, lx: 42, ly: 329 },
  { sign: 11, x: 0, y: 2, lx: 42, ly: 234 },
  { sign: 12, x: 0, y: 1, lx: 42, ly: 139 },
]

const ABBR = {
  Ascendant: 'As',
  Sun: 'Su',
  Moon: 'Mo',
  Mars: 'Ma',
  Mercury: 'Me',
  Jupiter: 'Ju',
  Venus: 'Ve',
  Saturn: 'Sa',
  Rahu: 'Ra',
  Ketu: 'Ke',
}

export default function KundliChart({ chart, locked = true }) {
  const { lang, t } = useLanguage()
  if (!chart?.raw) return null

  const raw = chart.raw
  const placements = {}
  Object.entries(raw).forEach(([name, body]) => {
    if (!body || typeof body !== 'object' || !body.sign) return
    const s = Number(body.sign)
    if (!placements[s]) placements[s] = []
    placements[s].push({ name, abbr: ABBR[name] || name.slice(0, 2), body })
  })

  return (
    <div style={{ position: 'relative' }}>
      <svg viewBox="0 0 370 370" style={{ width: '100%', display: 'block' }} role="img" aria-label={t.kundli.chartTitle}>
        <rect x="10" y="10" width="350" height="350" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="97.5" y="97.5" width="175" height="175" fill="none" stroke="currentColor" strokeWidth="1" />

        {/* Edge dividers */}
        {[
          [97.5, 10, 97.5, 97.5],
          [272.5, 10, 272.5, 97.5],
          [10, 97.5, 97.5, 97.5],
          [272.5, 97.5, 360, 97.5],
          [10, 272.5, 97.5, 272.5],
          [272.5, 272.5, 360, 272.5],
          [97.5, 272.5, 97.5, 360],
          [272.5, 272.5, 272.5, 360],
          [185, 10, 185, 97.5],
          [185, 272.5, 185, 360],
          [10, 185, 97.5, 185],
          [272.5, 185, 360, 185],
        ].map(([x1, y1, x2, y2], i) => (
          <motion.line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="currentColor"
            strokeWidth="0.8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {/* Corner diagonals — traditional diamond geometry */}
        {[
          [10, 10, 97.5, 97.5],
          [360, 10, 272.5, 97.5],
          [360, 360, 272.5, 272.5],
          [10, 360, 97.5, 272.5],
        ].map(([x1, y1, x2, y2], i) => (
          <motion.line
            key={`d${i}`}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.06 }}
          />
        ))}

        {CELLS.map((cell) => {
          const sign = getSign(cell.sign)
          const bodies = placements[cell.sign] || []
          const revealed = bodies.filter((b) => b.name === 'Ascendant' || b.name === 'Moon')
          const hiddenCount = bodies.length - revealed.length
          return (
            <g key={cell.sign}>
              <text
                x={cell.lx - 28}
                y={cell.ly - 22}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8"
                fill="#B34A33"
                letterSpacing="0.1em"
              >
                {String(cell.sign).padStart(2, '0')}
              </text>
              <text
                x={cell.lx - 28}
                y={cell.ly - 7}
                fontFamily="Cormorant Garamond, serif"
                fontSize="14"
                fill="currentColor"
              >
                {lang === 'hi' ? sign.hi : sign.en}
              </text>
              {revealed.map((b) => (
                <text
                  key={b.name}
                  x={cell.lx - 28}
                  y={cell.ly + 13 + revealed.indexOf(b) * 15}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10.5"
                  fontWeight="500"
                  fill="#B34A33"
                >
                  {b.abbr}
                  {b.name === 'Ascendant' ? ' · Lagna' : ''}
                </text>
              ))}
              {locked && hiddenCount > 0 && (
                <text
                  x={cell.lx - 28}
                  y={cell.ly + (revealed.length ? 29 : 13)}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fill="currentColor"
                  filter="blur(2px)"
                  opacity="0.55"
                >
                  •••••••
                </text>
              )}
            </g>
          )
        })}

        {/* Center seal */}
        <rect x="97.5" y="97.5" width="175" height="175" fill="var(--paper)" />
        <rect x="97.5" y="97.5" width="175" height="175" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="185" cy="160" r="30" fill="none" stroke="#B34A33" strokeWidth="0.8" />
        <ellipse cx="185" cy="160" rx="30" ry="11" transform="rotate(-28 185 160)" fill="none" stroke="currentColor" strokeWidth="0.7" />
        <text x="185" y="214" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="22" fill="currentColor" letterSpacing="0.1em">
          VYOMA
        </text>
        <text x="185" y="232" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#B34A33" letterSpacing="0.16em">
          D1 · RASI
        </text>
        {locked && (
          <>
            <rect x="97.5" y="248" width="175" height="24.5" fill="var(--paper)" />
            <text x="185" y="264" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="currentColor" opacity="0.6" letterSpacing="0.1em">
              {t.common.locked.toUpperCase()}
            </text>
          </>
        )}
      </svg>
      {locked && (
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            right: 12,
            width: 32,
            height: 32,
            border: '1px solid var(--line-strong)',
            display: 'grid',
            placeItems: 'center',
            background: 'var(--paper-bright)',
            color: 'var(--oxide)',
          }}
        >
          <Lock size={14} strokeWidth={1.5} />
        </div>
      )}
    </div>
  )
}
