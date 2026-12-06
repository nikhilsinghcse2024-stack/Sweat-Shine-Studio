# Sweat and Shine Fitness Studio — Website Guide

Calm, conversion-focused website for **Sweat and Shine Fitness Studio** (*Yoga & Aerobics Studio*, Defence Estate, Phase 2, Nagla Laturi, Agra).

---

## 1. How to Edit Studio Content (`src/data/site.ts`)

All editable studio copy, prices, timetable slots, classes, instructor bio, reviews, gallery photos, FAQs, offers, and contact links live in a single file:

- **`/src/data/site.ts`**

Search for **`PLACEHOLDER`** or **`TODO`** in `/src/data/site.ts` to find every value to confirm or replace before going live:
- Announcement bar offer (`siteConfig.announcement`)
- Placeholder class durations & two sample classes (`siteConfig.classesSection.classes`)
- Batch timings in the timetable modal (`siteConfig.timetable.slots`)
- Ruby Ma'am's real portrait & confirmed bio (`siteConfig.instructor`)
- Monthly / Quarterly / Half-yearly fees (`siteConfig.memberships.plans`)
- Reviewer names on the 5 Google reviews (`siteConfig.reviewsSection.reviews`)
- Real Google Business Profile Reviews URL & Instagram URL (`siteConfig.contact`)
- Real studio photographs (`siteConfig.hero.image`, `siteConfig.gallery.items`, `siteConfig.classesSection.classes`)
- FAQ items marked `isPlaceholder: true` (`siteConfig.faqs`)

---

## 2. How to Connect the Booking Form to Google Sheets (Webhook)

1. Create a Google Sheet with columns: `Timestamp`, `Source`, `Name`, `Phone`, `Interest`, `Preferred Batch`, `Start Date`, `Experience`, `Message`.
2. Open **Extensions → Apps Script**, paste a `doPost(e)` handler that parses `JSON.parse(e.postData.contents)` and appends a row to the active sheet.
3. Click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*), and copy the `https://script.google.com/macros/s/.../exec` URL.
4. Paste that URL into `siteConfig.booking.webhookUrl` in `/src/data/site.ts`.

Even without a webhook configured, every submission displays a confirmation summary and opens WhatsApp prefilled to `+91 82189 86124`.

---

## 3. Optional Gemini API Key Setup (`Find My Practice`)

The **Find My Practice** quiz always works out of the box using the deterministic local generator in `/src/lib/practiceFinder.ts`.

If you want optional AI-enhanced wording on Day 1 & Day 2 via the server-side `/api/practice-plan` endpoint (`server.ts`):
- Set `GEMINI_API_KEY` as a server-side environment variable (never expose it in client-side `VITE_*` variables).
- If the key is missing or any request fails, the app silently falls back to the local generator with zero error messages shown to visitors.

---

## 4. Analytics Hook

User interactions (CTA clicks, WhatsApp clicks, timetable opens, quiz completions, booking submissions) call `trackEvent()` in `/src/lib/analytics.ts`. Drop your GA4 (`gtag`), GTM (`dataLayer`), or Plausible script into `index.html` and events will forward automatically.

---

## 5. Deployment (Netlify / Vercel)

```bash
npm install
npm run build
```

- **Netlify**: Connect your repository, set **Build command** to `npm run build` and **Publish directory** to `dist`.
- **Vercel**: Import your repository; Vercel auto-detects Vite (`npm run build`, output directory `dist`).
- **Node / Full-Stack (with optional `/api/practice-plan`)**: Run `npm run build` followed by `NODE_ENV=production npm start` with `GEMINI_API_KEY` set in your host environment.
