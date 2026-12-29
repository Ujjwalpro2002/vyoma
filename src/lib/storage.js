const KEY = 'vyoma_last_reading'

export function saveReading(payload) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...payload, savedAt: Date.now() }))
  } catch {
    // ignore quota / privacy restrictions
  }
}

export function loadReading() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearReading() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
