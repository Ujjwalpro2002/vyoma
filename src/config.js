/**
 * VYOMA — SINGLE POINT OF CONFIGURATION
 * ---------------------------------------------------------------------------
 * 1. PAYMENT LINKS
 *    Replace `PAYMENT_URL` and the entries in `PAYMENT_LINKS` with your live
 *    payment links (Razorpay / Stripe / UPI / Instamojo etc.). Every paid
 *    button on the site reads from here, so one edit updates the whole site.
 *
 * 2. IMAGES
 *    Drop your photographs into `public/images/` and set their paths below.
 *    While a path is empty, Vyoma renders an intentional editorial placeholder
 *    frame instead of a broken image.
 *
 * 3. NO BACKEND / NO DATABASE
 *    Lead details are posted directly to Formspree from the browser.
 *    Chart & Panchang calculations come from FreeHoroscopeAPI (no API key).
 */

export const BRAND = {
  name: 'Vyoma',
  devanagari: 'व्योम',
  taglineEn: 'Vedic Astrology & Chronometry',
  taglineHi: 'वैदिक ज्योतिष एवं पंचांग',
}

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpprbypp'

export const API_BASE = 'https://freehoroscopeapi.com'

// ← ADD YOUR PAYMENT LINK HERE (e.g. https://razorpay.me/@vyoma or UPI link)
export const PAYMENT_URL = ''

export const PAYMENT_LINKS = {
  fullReport: PAYMENT_URL,
  compatibility: PAYMENT_URL,
  careerDasha: PAYMENT_URL,
  muhurat: PAYMENT_URL,
  consultation: PAYMENT_URL,
}

export const PRICE = {
  fullReport: 299,
}

export const IMAGES = {
  logo: '', // rectangular logo, e.g. '/images/logo.png' (shown in the header frame)
  heroPortrait: '', // e.g. '/images/vyoma-hero.jpg'
  practitioner: '', // e.g. '/images/astrologer.jpg'
  workspace: '', // e.g. '/images/workspace.jpg'
  chartDetail: '', // e.g. '/images/chart-detail.jpg'
}

// Cities with coordinates & IANA timezone / UTC offset for calculation
export const CITIES = [
  { id: 'delhi', en: 'New Delhi', hi: 'नई दिल्ली', lat: 28.6139, lon: 77.209, tz: 5.5 },
  { id: 'mumbai', en: 'Mumbai', hi: 'मुंबई', lat: 19.076, lon: 72.8777, tz: 5.5 },
  { id: 'bengaluru', en: 'Bengaluru', hi: 'बेंगलुरु', lat: 12.9716, lon: 77.5946, tz: 5.5 },
  { id: 'hyderabad', en: 'Hyderabad', hi: 'हैदराबाद', lat: 17.385, lon: 78.4867, tz: 5.5 },
  { id: 'chennai', en: 'Chennai', hi: 'चेन्नई', lat: 13.0827, lon: 80.2707, tz: 5.5 },
  { id: 'kolkata', en: 'Kolkata', hi: 'कोलकाता', lat: 22.5726, lon: 88.3639, tz: 5.5 },
  { id: 'pune', en: 'Pune', hi: 'पुणे', lat: 18.5204, lon: 73.8567, tz: 5.5 },
  { id: 'ahmedabad', en: 'Ahmedabad', hi: 'अहमदाबाद', lat: 23.0225, lon: 72.5714, tz: 5.5 },
  { id: 'jaipur', en: 'Jaipur', hi: 'जयपुर', lat: 26.9124, lon: 75.7873, tz: 5.5 },
  { id: 'lucknow', en: 'Lucknow', hi: 'लखनऊ', lat: 26.8467, lon: 80.9462, tz: 5.5 },
  { id: 'kanpur', en: 'Kanpur', hi: 'कानपुर', lat: 26.4499, lon: 80.3319, tz: 5.5 },
  { id: 'nagpur', en: 'Nagpur', hi: 'नागपुर', lat: 21.1458, lon: 79.0882, tz: 5.5 },
  { id: 'indore', en: 'Indore', hi: 'इंदौर', lat: 22.7196, lon: 75.8577, tz: 5.5 },
  { id: 'bhopal', en: 'Bhopal', hi: 'भोपाल', lat: 23.2599, lon: 77.4126, tz: 5.5 },
  { id: 'patna', en: 'Patna', hi: 'पटना', lat: 25.5941, lon: 85.1376, tz: 5.5 },
  { id: 'chandigarh', en: 'Chandigarh', hi: 'चंडीगढ़', lat: 30.7333, lon: 76.7794, tz: 5.5 },
  { id: 'dehradun', en: 'Dehradun', hi: 'देहरादून', lat: 30.3165, lon: 78.0322, tz: 5.5 },
  { id: 'varanasi', en: 'Varanasi', hi: 'वाराणसी', lat: 25.3176, lon: 82.9739, tz: 5.5 },
  { id: 'kochi', en: 'Kochi', hi: 'कोच्चि', lat: 9.9312, lon: 76.2673, tz: 5.5 },
  { id: 'guwahati', en: 'Guwahati', hi: 'गुवाहाटी', lat: 26.1445, lon: 91.7362, tz: 5.5 },
  { id: 'london', en: 'London', hi: 'लंदन', lat: 51.5072, lon: -0.1276, tz: 0 },
  { id: 'dubai', en: 'Dubai', hi: 'दुबई', lat: 25.2048, lon: 55.2708, tz: 4 },
  { id: 'singapore', en: 'Singapore', hi: 'सिंगापुर', lat: 1.3521, lon: 103.8198, tz: 8 },
  { id: 'newyork', en: 'New York', hi: 'न्यू यॉर्क', lat: 40.7128, lon: -74.006, tz: -5 },
  { id: 'sydney', en: 'Sydney', hi: 'सिडनी', lat: -33.8688, lon: 151.2093, tz: 10 },
]

export const DEFAULT_CITY = CITIES[0]
