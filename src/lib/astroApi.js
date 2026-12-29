import { API_BASE, FORMSPREE_ENDPOINT } from '../config'
import { getNakshatraByLongitude, getVimshottariDasha } from './astroCalc'

const withTimeout = (ms) => {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), ms)
  return { signal: controller.signal, clear: () => clearTimeout(id) }
}

async function requestJson(url, options = {}, timeoutMs = 25000) {
  const { signal, clear } = withTimeout(timeoutMs)
  try {
    const res = await fetch(url, { ...options, signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clear()
  }
}

/** Send inquiry details straight to Formspree — no backend, no database. */
export async function postToFormspree(payload) {
  return requestJson(
    FORMSPREE_ENDPOINT,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `Vyoma · New Kundli inquiry — ${payload.name || 'Unnamed'}`,
        ...payload,
      }),
    },
    15000
  )
}

function birthPayload({ date, time = '12:00', city }) {
  const [year, month, day] = String(date).split('-').map(Number)
  const [hours, minutes] = String(time || '12:00').split(':').map(Number)
  return {
    year,
    month,
    date: day,
    hours: hours || 0,
    minutes: minutes || 0,
    seconds: 0,
    latitude: city.lat,
    longitude: city.lon,
    timezone: city.tz,
    config: {
      observation_point: 'topocentric',
      ayanamsha: 'lahiri',
      language: 'en',
    },
  }
}

/** Compute the sidereal D1 birth chart and enrich it with local Vedic details. */
export async function fetchBirthChart({ date, time, city }) {
  const body = { chart: 'D1', format: 'positions', layout: 'south_india', ...birthPayload({ date, time, city }) }
  const json = await requestJson(`${API_BASE}/charts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const output = json.output || json.data || {}
  if (!output.Ascendant || !output.Moon) throw new Error('Incomplete chart')

  const moonLongitude = output.Moon.natal_longitude ?? 0
  const nakshatra = getNakshatraByLongitude(moonLongitude)
  const dasha = getVimshottariDasha(moonLongitude, new Date(`${date}T${time || '12:00'}:00`))

  return {
    raw: output,
    ascendant: output.Ascendant,
    moon: output.Moon,
    sun: output.Sun,
    nakshatra,
    dasha,
  }
}

/** Complete live Panchang for a date + city (all free). */
export async function fetchPanchang(date, city) {
  const includes = [
    'summary',
    'tithi',
    'nakshatra',
    'yoga',
    'karana',
    'weekday',
    'rahu_kalam',
    'yama_gandam',
    'gulika_kalam',
    'abhijit',
    'brahma_muhurat',
    'choghadiya',
  ]
  const body = {
    include: includes,
    ...birthPayload({ date, time: '12:00', city }),
  }

  const [panchangRes, timesRes] = await Promise.allSettled([
    requestJson(
      `${API_BASE}/panchang`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
      28000
    ),
    requestJson(
      `${API_BASE}/api/v1/times?lat=${city.lat}&lng=${city.lon}&date=${date}&include=moon_details`,
      {},
      20000
    ),
  ])

  if (panchangRes.status === 'rejected') throw panchangRes.reason
  return {
    panchang: panchangRes.value.output || panchangRes.value,
    times: timesRes.status === 'fulfilled' ? timesRes.value : null,
  }
}

/** Lightweight almanac line for the home hero. */
export async function fetchTodayAlmanac(city) {
  const data = await requestJson(`${API_BASE}/api/v1/panchang?lat=${city.lat}&lng=${city.lon}`)
  return {
    tithi: data?.tithi?.at_start?.name,
    paksha: data?.tithi?.at_start?.paksha,
    nakshatra: data?.nakshatra?.at_start?.name,
    weekday: data?.weekday,
    date: data?.date,
  }
}

export async function fetchHoroscope(sign, period = 'daily') {
  return requestJson(`${API_BASE}/api/v1/get-horoscope/${period}?sign=${encodeURIComponent(sign)}`)
}

export async function fetchLucky(sign) {
  return requestJson(`${API_BASE}/api/v1/lucky?sign=${encodeURIComponent(sign)}`)
}
