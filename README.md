# Sehat Family Clinic — Accessible, Fast One-Page Website (Variant C)

A modern, mobile-first healthcare website for **Sehat Family Clinic** in Gujranwala, Pakistan. Built with React, TypeScript, Tailwind CSS v4, and Vite — engineered for **slow 3G phones** and **older patients** (`18px` minimum body text, `48px` minimum tap targets, and zero hover-only content).

> **Placeholder Notice:** All consultation fees, opening hours, practitioner profiles, street address, map link, and the phone/WhatsApp number (`+92 300 0000000`) are unverified demonstration placeholders. Replace them inside `src/data/clinicData.ts` before real-world use.

---

## Key Features

- **Modern Royal-Blue & White Design:** Crisp, trustworthy healthcare aesthetic with a custom sculpted brand emblem (also wired as the URL favicon).
- **8 Sample Services & Clear Fees:** Organized across `General` (4), `Dental` (2), and `Skin` (2) with tabular PKR fees, plain-English descriptions, and direct **Book on WhatsApp** links.
- **Interactive Filtering & Search:** Keyboard-accessible `All`, `General`, `Dental`, and `Skin` filter tabs with live `aria-live` count announcements, instant search, and department photography.
- **Interactive WhatsApp Booking Builder:** Pick a department, service, preferred day, time window, and optional patient note to preview a formatted message, open WhatsApp directly, or copy it in one tap.
- **Older-User Accessibility:** Minimum `18px` body text, `48px+` touch targets, surface-aware `3px` visible keyboard focus rings (blue on light, white on blue/navy), `prefers-reduced-motion` support, and WCAG AA+ contrast.
- **Slow-3G Performance Discipline:**
  - All 5 photographs compressed to **141 KB total WebP** (down from 3.1 MB — **>95% reduction**) with progressive JPEG fallbacks (`260 KB` total).
  - Hero WebP preloaded with `fetchpriority="high"`; below-the-fold images lazy-loaded with explicit `width`/`height` attributes (zero layout shift).
  - Only **2 lean Google Fonts** (`Plus Jakarta Sans` + `DM Sans`) with exact weights, `preconnect`, and `display=swap`.
  - No animation libraries, carousels, map iframes, or autoplay media.

---

## Project Structure

```text
├── index.html                           # Lean font loading, favicon, hero preload, SEO metadata
├── public/
│   ├── favicon.svg                      # Sculpted brand emblem for browser tab
│   └── images/                          # Optimized WebP (141 KB total) + progressive JPEG fallbacks
├── src/
│   ├── data/clinicData.ts               # Centralized config, sample services, hours, FAQs & WA builder
│   ├── components/
│   │   ├── Navbar.tsx                   # 3-zone sticky header + accessible mobile drawer
│   │   ├── HeroSection.tsx              # Hero split, quick-call copy card & live sample hours card
│   │   ├── ServicesSection.tsx          # Royal-blue band, dept filters, search & fee cards
│   │   ├── AboutSection.tsx             # Clinic overview + 3-step booking guide
│   │   ├── CareTeamSection.tsx          # Honest placeholder department profiles
│   │   ├── BookingAndContactSection.tsx # Interactive WA builder, hours table & directions
│   │   ├── FaqSection.tsx               # Accessible click-to-expand FAQ accordion
│   │   └── Footer.tsx                   # Deep-navy footer with links & placeholder notice
│   ├── App.tsx                          # Scroll-spy nav & booking state coordination
│   └── index.css                        # Tailwind v4 theme, 18px base, focus-visible rings
├── DECISION-NOTE.md                     # Performance & trade-off decision note (150–250 words)
└── README.md
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. To verify the production build and TypeScript check:

```bash
npm run lint
npm run build
```

---

## Configuring Real Clinic Details

Open **`src/data/clinicData.ts`** and update `CLINIC_CONFIG`:

- `whatsappDigits`: Real clinic number with country code, digits only (e.g. `"923001234567"`).
- `phoneDisplay`: Human-readable phone string.
- `isPlaceholderNumber`: Set to `false` to hide the placeholder notice.
- `addressPlaceholder` and `mapsUrl`: Replace with the verified clinic street address and Google Maps link.
- `hours`, `SERVICES`, and `DEPARTMENTS`: Replace sample timings, PKR fees, and placeholder practitioner profiles.

---

## Testing Checklist (`360px` & Desktop)

- [ ] Zero horizontal overflow at `320px`, `360px`, `390px`, `768px`, and `1440px`.
- [ ] All body copy renders at `>= 18px` and all interactive buttons/links are `>= 48px` tall.
- [ ] Filters display `8` (All), `4` (General), `2` (Dental), and `2` (Skin) items accurately.
- [ ] Instant search filters services and displays a working `Show All Services` reset button when empty.
- [ ] Clicking **Request Slot** pre-fills the service in the WhatsApp Booking Builder and scrolls cleanly.
- [ ] **Book on WhatsApp** URL-encodes the selected service, sample fee, day, time window, and notes correctly.
- [ ] Keyboard `Tab` shows crisp blue or white focus rings on every control.
- [ ] Hero WebP loads immediately and below-the-fold images lazy-load with zero console errors.
