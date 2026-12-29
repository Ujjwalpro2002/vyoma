# Vyoma — Vedic Astrology & Panchang

A front-end-only React + Vite website. No backend, no database.

## Run locally

```bash
npm install
npm run dev
```

Build for static hosting (Netlify, Vercel, Cloudflare Pages, GitHub Pages):

```bash
npm run build
```

### Deploying to Cloudflare (Workers / Wrangler — recommended here)

`wrangler.jsonc` is included and uses `assets.not_found_handling: "single-page-application"`, so routes like `/kundli` and `/panchang` work on refresh without a `_redirects` file.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Build output directory: `dist`

**Important:** do **not** add `public/_redirects`. Wrangler's SPA mode rejects `/* /index.html 200` with `Invalid _redirects configuration: Infinite loop detected`. If Cloudflare previously auto-generated a `wrangler.jsonc` in your repository during setup, you can keep it or replace it with the one in this repo — just make sure no `_redirects` file ships in `dist/`.

### Deploying to Cloudflare Pages (alternative)

**Direct upload:** unzip `vyoma-dist.zip` and upload that folder (`index.html`, `assets/`, `images/`). Do **not** upload the raw source `index.html` — it references `/src/main.jsx`, which browsers cannot run and results in a blank white page.

**Git integration:** Build command `npm run build`, Build output directory `dist`. If direct links such as `/kundli` 404 on refresh in Pages, add a `_redirects` file containing `/* /index.html 200` to the Pages deployment only (never in the Wrangler/Workers project).

## What is live

| Feature | Access | Data source |
| --- | --- | --- |
| Free Kundli preview (name + DOB + email → D1 chart, Lagna, Moon sign, Nakshatra, one chart insight; rest locked) | Free preview, ₹299 full report | `POST https://freehoroscopeapi.com/charts` (Lahiri, JPL DE421) |
| Inquiry / lead recording | On Kundli submit & About contact form | Formspree `https://formspree.io/f/xpprbypp` |
| Daily Panchang (tithi, nakshatra, yoga, karana, sunrise/set, moonrise/set, Rahu Kaal, Yamaganda, Gulika, Abhijit, Brahma Muhurat, 16 Choghadiya intervals) | **100% free** | `POST https://freehoroscopeapi.com/panchang` + `GET /api/v1/times` |
| Daily / Weekly / Monthly Horoscope by Moon sign + lucky picks | **100% free** | `GET https://freehoroscopeapi.com/api/v1/get-horoscope/*` & `/api/v1/lucky` |
| Moon sign locator | **100% free** | `POST /charts` |
| Reports & services with payment buttons | ₹299 & by request | Payment link from config |

The site opens in **Hindi by default** with an **EN / हिं** switch and a **light/dark theme toggle** in the header (both remembered in `localStorage`). The header contains a **rectangular logo placeholder** — set `IMAGES.logo` in `src/config.js` to drop in your own logo.

## Before you launch — two edits in `src/config.js`

1. **Payment link:** set `PAYMENT_URL` (or individual keys in `PAYMENT_LINKS`) to your Razorpay / Stripe / UPI / payment page link. Every paid button on the site reads from this file.
2. **Images:** place your photographs in `public/images/` and set their paths in `IMAGES` (`heroPortrait`, `practitioner`, `workspace`, `chartDetail`). Until then, the site shows intentional editorial placeholder frames.

Also confirm the Formspree form `xpprbypp` is connected to the email address where you want to receive inquiries, and add your live domain to its allowed origins if required.

## Notes

- The complimentary Kundli preview is stored in the visitor's `localStorage` so a page refresh does not lose it. Lead details are sent to Formspree; nothing is written to a database.
- Birth time is optional. When omitted, noon is used — Moon sign and nakshatra remain reliable, while Lagna and house placements require an exact birth time (clearly stated in the form).
- Astronomical calculations use FreeHoroscopeAPI's Lahiri approximation and whole-sign houses. Provide the attribution link in the footer as required by the API's terms.
