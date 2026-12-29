export const SIGNS = [
  { num: 1, en: 'Aries', hi: 'मेष', glyph: '♈', element: 'Fire', elementHi: 'अग्नि', lord: 'Mars' },
  { num: 2, en: 'Taurus', hi: 'वृषभ', glyph: '♉', element: 'Earth', elementHi: 'पृथ्वी', lord: 'Venus' },
  { num: 3, en: 'Gemini', hi: 'मिथुन', glyph: '♊', element: 'Air', elementHi: 'वायु', lord: 'Mercury' },
  { num: 4, en: 'Cancer', hi: 'कर्क', glyph: '♋', element: 'Water', elementHi: 'जल', lord: 'Moon' },
  { num: 5, en: 'Leo', hi: 'सिंह', glyph: '♌', element: 'Fire', elementHi: 'अग्नि', lord: 'Sun' },
  { num: 6, en: 'Virgo', hi: 'कन्या', glyph: '♍', element: 'Earth', elementHi: 'पृथ्वी', lord: 'Mercury' },
  { num: 7, en: 'Libra', hi: 'तुला', glyph: '♎', element: 'Air', elementHi: 'वायु', lord: 'Venus' },
  { num: 8, en: 'Scorpio', hi: 'वृश्चिक', glyph: '♏', element: 'Water', elementHi: 'जल', lord: 'Mars' },
  { num: 9, en: 'Sagittarius', hi: 'धनु', glyph: '♐', element: 'Fire', elementHi: 'अग्नि', lord: 'Jupiter' },
  { num: 10, en: 'Capricorn', hi: 'मकर', glyph: '♑', element: 'Earth', elementHi: 'पृथ्वी', lord: 'Saturn' },
  { num: 11, en: 'Aquarius', hi: 'कुंभ', glyph: '♒', element: 'Air', elementHi: 'वायु', lord: 'Saturn' },
  { num: 12, en: 'Pisces', hi: 'मीन', glyph: '♓', element: 'Water', elementHi: 'जल', lord: 'Jupiter' },
]

export const NAKSHATRAS = [
  { en: 'Ashwini', hi: 'अश्विनी', lord: 'Ketu' },
  { en: 'Bharani', hi: 'भरणी', lord: 'Venus' },
  { en: 'Krittika', hi: 'कृत्तिका', lord: 'Sun' },
  { en: 'Rohini', hi: 'रोहिणी', lord: 'Moon' },
  { en: 'Mrigashira', hi: 'मृगशीर्ष', lord: 'Mars' },
  { en: 'Ardra', hi: 'आर्द्रा', lord: 'Rahu' },
  { en: 'Punarvasu', hi: 'पुनर्वसु', lord: 'Jupiter' },
  { en: 'Pushya', hi: 'पुष्य', lord: 'Saturn' },
  { en: 'Ashlesha', hi: 'आश्लेषा', lord: 'Mercury' },
  { en: 'Magha', hi: 'मघा', lord: 'Ketu' },
  { en: 'Purva Phalguni', hi: 'पूर्व फाल्गुनी', lord: 'Venus' },
  { en: 'Uttara Phalguni', hi: 'उत्तर फाल्गुनी', lord: 'Sun' },
  { en: 'Hasta', hi: 'हस्त', lord: 'Moon' },
  { en: 'Chitra', hi: 'चित्रा', lord: 'Mars' },
  { en: 'Swati', hi: 'स्वाति', lord: 'Rahu' },
  { en: 'Vishakha', hi: 'विशाखा', lord: 'Jupiter' },
  { en: 'Anuradha', hi: 'अनुराधा', lord: 'Saturn' },
  { en: 'Jyeshtha', hi: 'ज्येष्ठा', lord: 'Mercury' },
  { en: 'Mula', hi: 'मूल', lord: 'Ketu' },
  { en: 'Purva Ashadha', hi: 'पूर्वाषाढा', lord: 'Venus' },
  { en: 'Uttara Ashadha', hi: 'उत्तराषाढा', lord: 'Sun' },
  { en: 'Shravana', hi: 'श्रवण', lord: 'Moon' },
  { en: 'Dhanishta', hi: 'धनिष्ठा', lord: 'Mars' },
  { en: 'Shatabhisha', hi: 'शतभिषा', lord: 'Rahu' },
  { en: 'Purva Bhadrapada', hi: 'पूर्व भाद्रपद', lord: 'Jupiter' },
  { en: 'Uttara Bhadrapada', hi: 'उत्तर भाद्रपद', lord: 'Saturn' },
  { en: 'Revati', hi: 'रेवती', lord: 'Mercury' },
]

const DASHA_ORDER = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury']
const DASHA_YEARS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 }
const NAKSHATRA_SPAN = 360 / 27

export function getSign(num) {
  return SIGNS[(Number(num) - 1 + 12) % 12] || SIGNS[0]
}

export function getSignByName(name) {
  return SIGNS.find((s) => s.en.toLowerCase() === String(name || '').toLowerCase()) || SIGNS[0]
}

export function getNakshatraByLongitude(longitude) {
  const deg = ((longitude % 360) + 360) % 360
  const index = Math.min(26, Math.floor(deg / NAKSHATRA_SPAN))
  const within = deg - index * NAKSHATRA_SPAN
  const pada = Math.min(4, Math.floor(within / (NAKSHATRA_SPAN / 4)) + 1)
  return { index, pada, ...NAKSHATRAS[index] }
}

export function getNakshatraByName(name) {
  return NAKSHATRAS.find((n) => n.en.toLowerCase() === String(name || '').toLowerCase()) || null
}

const TITHI_HI = {
  Pratipada: 'प्रतिपदा', Dvitiya: 'द्वितीया', Tritiya: 'तृतीया', Chaturthi: 'चतुर्थी',
  Panchami: 'पंचमी', Shashthi: 'षष्ठी', Saptami: 'सप्तमी', Ashtami: 'अष्टमी',
  Navami: 'नवमी', Dashami: 'दशमी', Ekadashi: 'एकादशी', Dvadashi: 'द्वादशी',
  Trayodashi: 'त्रयोदशी', Chaturdashi: 'चतुर्दशी', Purnima: 'पूर्णिमा', Amavasya: 'अमावस्या',
}

export function localizeTithi(name, lang) {
  if (lang !== 'hi' || !name) return name || '—'
  return TITHI_HI[name] || name
}

export function localizeNakshatra(name, lang) {
  if (lang !== 'hi' || !name) return name || '—'
  return getNakshatraByName(name)?.hi || name
}

/** Compute Vimshottari Mahadasha sequence from the Moon's natal sidereal longitude. */
export function getVimshottariDasha(moonLongitude, birthDate) {
  const { index, pada } = getNakshatraByLongitude(moonLongitude)
  const startLord = DASHA_ORDER[index % 9]
  const spanRemaining = (1 - ((moonLongitude % NAKSHATRA_SPAN) / NAKSHATRA_SPAN)) * DASHA_YEARS[startLord]
  const start = new Date(birthDate)
  const periods = []
  let cursor = new Date(start.getTime())
  for (let i = 0; i < 9; i += 1) {
    const lord = DASHA_ORDER[(index + i) % 9]
    const years = i === 0 ? spanRemaining : DASHA_YEARS[lord]
    const next = new Date(cursor.getTime() + years * 365.2425 * 24 * 3600 * 1000)
    periods.push({ lord, start: cursor.toISOString(), end: next.toISOString(), years })
    cursor = next
  }
  return { startLord, pada, periods, nakshatra: NAKSHATRAS[index] }
}

export function getCurrentMahadasha(dasha) {
  const now = Date.now()
  return (
    dasha?.periods?.find((p) => new Date(p.start).getTime() <= now && new Date(p.end).getTime() > now) ||
    dasha?.periods?.[0] ||
    null
  )
}

const HOUSE_THEMES_EN = {
  1: 'identity, initiative and the way you meet the world',
  2: 'speech, family, resources and accumulated value',
  3: 'effort, communication, courage and siblings',
  4: 'home, schooling, inner ease and property',
  5: 'creativity, intellect, children and discretion',
  6: 'discipline, service, competition and obstacles overcome',
  7: 'partnership, marriage and sustained commitment',
  8: 'transition, shared resources and hidden depths',
  9: 'belief, higher study, travel and dharma',
  10: 'vocation, public role and earned standing',
  11: 'community, networks, gains and long-range aims',
  12: 'rest, solitude, foreign lands and release',
}

const HOUSE_THEMES_HI = {
  1: 'पहचान, पहल और संसार से मिलने का ढंग',
  2: 'वाणी, परिवार, संसाधन और संचित मूल्य',
  3: 'प्रयास, संवाद, साहस और भाई-बहन',
  4: 'गृह, शिक्षा, आंतरिक सुख और संपत्ति',
  5: 'रचनात्मकता, बुद्धि, संतान और विवेक',
  6: 'अनुशासन, सेवा, प्रतिस्पर्धा और कठिनाइयों पर विजय',
  7: 'साझेदारी, विवाह और स्थायी प्रतिबद्धता',
  8: 'परिवर्तन, साझा संसाधन और गहरे अनुभव',
  9: 'विश्वास, उच्च अध्ययन, यात्रा और धर्म',
  10: 'व्यवसाय, सार्वजनिक भूमिका और अर्जित प्रतिष्ठा',
  11: 'समुदाय, संपर्क, लाभ और दीर्घकालिक लक्ष्य',
  12: 'विश्राम, एकांत, विदेश और मुक्ति',
}

export function getHouseInsight(planetName, sign, house, lang) {
  const themes = lang === 'hi' ? HOUSE_THEMES_HI : HOUSE_THEMES_EN
  const theme = themes[house] || themes[1]
  const signName = lang === 'hi' ? getSignByName(sign).hi : getSignByName(sign).en
  if (lang === 'hi') {
    return `आपका चंद्रमा ${signName} राशि के ${house}वें भाव में है — यह क्षेत्र ${theme} से जुड़ा है।`
  }
  return `Your Moon occupies ${signName} in the ${house}${ordinal(house)} house — the sector of ${theme}.`
}

export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return s[(v - 20) % 10] || s[v] || s[0]
}

export function formatTimeFromISO(str) {
  if (!str) return '—'
  // Handles "2026-12-29 14:07:20.554079" or ISO with offset
  const cleaned = str.replace(' ', 'T')
  const d = new Date(cleaned)
  if (Number.isNaN(d.getTime())) {
    const match = str.match(/(\d{1,2}):(\d{2})/)
    return match ? `${match[1]}:${match[2]}` : str
  }
  return d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })
}

export function formatTimeShort(str) {
  if (!str) return '—'
  const match = String(str).match(/(\d{1,2}):(\d{2})/)
  if (!match) return '—'
  const h = Number(match[1])
  const m = match[2]
  const suffix = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `${h12}:${m} ${suffix}`
}

export function formatDateDisplay(isoDate, lang) {
  if (!isoDate) return '—'
  const d = new Date(`${isoDate}T12:00:00`)
  if (Number.isNaN(d.getTime())) return isoDate
  return d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
