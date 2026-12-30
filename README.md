# Sehat Family Clinic

A fast, mobile-first healthcare website for **Sehat Family Clinic** in Gujranwala, Pakistan — built for families and older patients on slow 3G phones, with a clear **Book on WhatsApp** action, `18px+` readable text, `48px+` tap targets, and no hover-only content.

**Live Site:** [https://sehat-family-clinic.vercel.app/](https://sehat-family-clinic.vercel.app/)  
**Repository:** [https://github.com/Sauban1222/Sehat-Family-Clinic](https://github.com/Sauban1222/Sehat-Family-Clinic)

---

## Screenshots

### Desktop (`1440px`)
![Sehat Family Clinic desktop hero](screenshots/desktop-hero.png)
![Sehat Family Clinic desktop services and department filter](screenshots/desktop-services.png)

### Mobile (`360px`)
| Hero View | Dental Filter Active |
| :---: | :---: |
| ![Sehat Family Clinic mobile 360px hero](screenshots/mobile-360-hero.png) | ![Sehat Family Clinic mobile 360px dental filter](screenshots/mobile-360-services-dental.png) |

---

## Highlights

- **8 Sample Services & Clear Fees:** Organized across **General (4)**, **Dental (2)**, and **Skin (2)** with tabular PKR prices and instant filter/search controls.
- **One Clear Action:** **Book on WhatsApp** appears directly on service cards and connects to a simple message builder that lets patients pick a service, day, and time window before opening WhatsApp.
- **Built for Older Visitors:** Minimum `18px` body text, every tested tap target at `360px` is at least `48px` tall, zero horizontal overflow, high-contrast colors, and clear keyboard focus states.
- **Fast on Slow Connections:** 5 photographs compressed to **141 KB total WebP** (with progressive JPEG fallbacks), preloaded hero image, lazy-loaded below-the-fold images, and only 2 lean Google Fonts.

**Tech Stack:** React 19 · TypeScript · Tailwind CSS v4 · Vite 8 · `lucide-react`

---

## Decision Note

Sehat Family Clinic serves families and older patients in Gujranwala who frequently browse on budget smartphones over slow 3G connections. Every technical and visual choice prioritized fast first paint, clear readability, and dependable tap interactions over decorative bloat.

I deliberately left out heavy animation libraries, carousels, icon packs beyond tree-shaken UI icons, embedded Google Maps iframes, autoplay video, and client-side authentication or databases. An embedded map iframe alone adds hundreds of kilobytes and delays interactivity; a direct Google Maps link gives patients faster turn-by-turn directions at zero payload cost. Likewise, appointment booking uses a lightweight client-side WhatsApp message builder rather than a fragile custom backend, because clinic confirmations happen directly on WhatsApp.

For media, all five photographs were resized to display-matched dimensions, stripped of metadata, and compressed into WebP files totaling 141 KB (down from 3.1 MB of unoptimized JPEGs — over 95% smaller), paired with progressive JPEG fallbacks. The hero image uses `preload` and `fetchpriority="high"`, while below-the-fold images load lazily with explicit `width` and `height` attributes to prevent layout shift.

Typography is limited to two lean Google Fonts (`Plus Jakarta Sans` and `DM Sans`) with only essential weights, `preconnect`, and `display=swap`. Body copy stays at 18px minimum, every tap target is at least 48px tall, no information is hidden behind hover, and focus rings switch between royal blue and white to preserve contrast across light and dark sections.

---

> **Note on sample data:** Consultation fees, clinic timings, practitioner notes, street address, map link, and the phone/WhatsApp number (`+92 300 0000000`) are placeholder demo values stored in `src/data/clinicData.ts` for preview purposes.
