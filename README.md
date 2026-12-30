# Sehat Family Clinic

A fast, mobile-first one-page clinic website built for **Front-End Web Development Internship — Variant C** (Gujranwala, Pakistan). It is designed for families and older patients browsing on slow 3G phones, with a clear **Book on WhatsApp** flow, readable `18px+` text, large `48px+` tap targets, and zero hover-only content.

- **Live Demo:** https://sehat-family-clinic.vercel.app/
- **GitHub Repository:** https://github.com/Sauban1222/Sehat-Family-Clinic

> **Placeholder notice:** Phone/WhatsApp number (`+92 300 0000000`), address, hours, doctor/department notes, and PKR fees are sample placeholders for demo purposes. Update them in `src/data/clinicData.ts` before real-world use.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** (build tool & dev server)
- **Tailwind CSS v4** (utility styling & theme tokens)
- **lucide-react** (lightweight tree-shaken UI icons)
- **WebP + progressive JPEG** images (optimized with explicit `width`/`height`)
- **Google Fonts:** `Plus Jakarta Sans` & `DM Sans` (lean weights, `display=swap`)

---

## Setup Steps

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start the local dev server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.
3. **Check TypeScript & build for production**
   ```bash
   npm run lint
   npm run build
   ```
4. **Preview the production build**
   ```bash
   npm run preview
   ```

---

## Screenshots

### Desktop (1440px)
![Desktop Hero](./screenshots/desktop-hero.png)
![Desktop Services & Filters](./screenshots/desktop-services.png)

### Mobile (360px)
| Hero (`360px`) | Services — Dental Filter (`360px`) |
| :---: | :---: |
| ![Mobile Hero](./screenshots/mobile-360-hero.png) | ![Mobile Services Dental Filter](./screenshots/mobile-360-services-dental.png) |

Full-page captures are also included in the `screenshots/` folder:
- `screenshots/desktop-full.png`
- `screenshots/mobile-360-full.png`

---

## What's Inside (Short Explanation)

- **Hero & Quick Actions:** Clear headline, primary **Book on WhatsApp** button, **View Services & Fees** anchor, one-tap phone copy card, and sample clinic hours.
- **8 Services & Interactive Filter:** Filterable across **All (8)**, **General (4)**, **Dental (2)**, and **Skin (2)** with instant text search, live result count (`aria-live="polite"`), and readable tabular PKR fees.
- **WhatsApp Booking Builder:** Pick a department, service, day, time window, and optional note to preview and send a pre-filled WhatsApp message (or copy it in one tap).
- **Timings, Location & FAQ:** Highlighted current-day sample hours, direct Google Maps link, expandable FAQ accordion, and honest placeholder notices.
- **Custom Logo & Favicon:** Crisp SVG emblem displayed in the navbar, footer, and browser tab (`public/favicon.svg`).

---

## Detail Notes (Performance, Accessibility & Trade-offs)

- **Slow-3G Performance:** All 5 photos were resized to display dimensions, stripped of metadata, and compressed to **141 KB total WebP** (down from 3.1 MB — over 95% smaller) with progressive JPEG fallbacks (`264 KB` total). The hero WebP uses `preload` and `fetchpriority="high"`; below-the-fold photos use lazy loading with explicit dimensions to prevent layout shift.
- **What I Deliberately Left Out:** Heavy animation libraries, carousels, embedded Google Maps iframes, autoplay video, and custom backend/auth databases. Using a direct Google Maps link and a client-side WhatsApp message builder keeps load times fast and matches how a small clinic actually confirms appointments.
- **Accessibility & Older Visitors:**
  - Minimum **`18px` body text** across the page.
  - All **53 interactive controls** tested at `360px` are **`>= 48px` tall**.
  - **Zero horizontal overflow** at `360px` and `1440px`.
  - **No information hidden behind hover** — everything works by direct tap or click.
  - Surface-aware `3px` keyboard focus rings (royal blue on light backgrounds, crisp white on blue/navy sections) and `prefers-reduced-motion` support.
- **Extra Decision Note:** A standalone 229-word summary is also included in `DECISION-NOTE.md`.

---

## Updating Real Clinic Info

Edit **`src/data/clinicData.ts`** to replace `whatsappDigits`, `phoneDisplay`, `isPlaceholderNumber` (set to `false` once real), `addressPlaceholder`, `mapsUrl`, `hours`, `DEPARTMENTS`, and `SERVICES`.

---

## Project Folder Map

```text
├── index.html                  # Fonts, favicon, hero preload, meta tags
├── public/
│   ├── favicon.svg             # Browser tab logo
│   └── images/                 # Optimized WebP & progressive JPEG images
├── screenshots/                # Desktop & 360px mobile screenshots
├── src/
│   ├── data/clinicData.ts      # Config, 8 services, hours, FAQs & WA helper
│   ├── components/             # Navbar, Hero, Services, About, CareTeam, Booking, FAQ, Footer
│   ├── App.tsx                 # Scroll-spy nav & booking state
│   └── index.css               # Tailwind v4 theme, 18px base & focus rings
├── DECISION-NOTE.md            # Short 229-word decision note
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```
