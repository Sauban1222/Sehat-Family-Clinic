# Sehat Family Clinic — Professional Healthcare Website

A calm, accessible, mobile-first one-page website for **Sehat Family Clinic** in Gujranwala, Pakistan. Built with semantic HTML5, modern CSS3, vanilla JavaScript (ES6+), and optimized WebP/JPEG healthcare photography.

> **Placeholder Notice:** All consultation fees, opening hours, practitioner profiles, street address, map link, and the phone/WhatsApp number (`+92 300 0000000`) are unverified demonstration placeholders. Replace them with confirmed clinic details before real-world use.

---

## Visual Identity Rationale

- **Deep Botanical Teal (`#0D4F4A`) & Forest Slate (`#122624`):** Convey medical professionalism, trust, and calm authority without harsh hospital-blue glare.
- **Warm Alabaster (`#F9F8F5`) & Soft Mineral Sage (`#EDF2EE`):** Gentle on older visitors' eyes while maintaining WCAG AA+ readability (`6.8:1+` body contrast).
- **Muted Terracotta Brass (`#A9653B`):** Applied sparingly for hairlines and active indicators to bring human warmth appropriate for a family clinic.
- **Typography:** `Fraunces` (warm, approachable editorial headings) paired with `Plus Jakarta Sans` (clear, high-x-height body copy at `18px` minimum) and reliable system fallbacks.

---

## Project Structure

```text
sehat-family-clinic/
├── index.html                  # Semantic single-page HTML5 markup (Sections A–J)
├── styles.css                  # Original botanical teal & alabaster design system
├── script.js                   # Centralized WhatsApp config, filters & mobile menu
├── assets/
│   ├── favicon.svg             # Minimalist clinic cross mark favicon
│   └── images/
│       ├── clinic-lounge.{webp,jpg}
│       ├── consultation-desk.{webp,jpg}
│       ├── service-general.{webp,jpg}
│       ├── service-dental.{webp,jpg}
│       └── service-skin.{webp,jpg}
├── DECISION-NOTE.md            # Engineering & performance decision note (150–250 words)
└── README.md                   # Documentation and customization guide
```

---

## Key Features

- **Complete Single-Page Architecture:** Navigation, Hero, About, Medical Services, Care Team (placeholder profiles only), Why Choose Us, Opening Hours, Location & Contact, Appointment CTA, and Footer.
- **Interactive Service Filtering:** Keyboard-operable `All`, `General`, `Dental`, and `Skin` filters that update both the department photo strip and the 2-column readable fee ledger without reloading the page.
- **Eight Sample Services:** Organized with plain descriptions, tabular PKR fees, and service-specific WhatsApp inquiry links.
- **WhatsApp Request Flow:** Properly URL-encoded prefilled messages via `https://wa.me/`, clearly stating that messages request—rather than confirm—an appointment.
- **Performance & Accessibility:** `167 KB` total WebP image payload, lazy loading below the fold, explicit dimensions, `18px` minimum body text, `48px` minimum touch targets, visible focus rings, and `prefers-reduced-motion` compliance.

---

## How to Run Locally

1. Download or open the project folder.
2. Double-click **`index.html`** to open it directly in any modern browser.
3. Optional local server:
   - **VS Code:** Right-click `index.html` → *Open with Live Server*.
   - **Python:** Run `python3 -m http.server 8000` and open `http://localhost:8000`.
   - **Node:** Run `npx serve .` and open the printed local URL.

---

## Configuring Actual Clinic Details

### 1. WhatsApp & Phone Number
Open **`script.js`** and update `CLINIC_CONFIG` at the top:

```js
const CLINIC_CONFIG = {
  name: "Sehat Family Clinic",
  whatsappNumber: "923001234567", // Digits only (country code + number)
  phoneDisplay: "+92 300 1234567",
  isPlaceholderNumber: false, // Hides the placeholder reminder note
  ...
};
```

This single update refreshes every WhatsApp booking button and `tel:` link across the website.

### 2. Services & Consultation Fees
Edit the `<article class="service-row">` blocks inside `#services` in `index.html`. Update both `.service-fee` and `data-service-fee` (plus `data-whatsapp-service` if renaming a service).

### 3. Care Team Profiles
Replace `[General Practitioner Name]`, `[Dental Practitioner Name]`, and `[Skin Practitioner Name]` inside `#team` in `index.html` with verified staff names, qualifications, and schedules.

### 4. Opening Hours, Address & Directions
Update the schedule table in `#contact`, the hero strip, and the footer. Replace `[Street Address Placeholder, Gujranwala]` and update the **Get Directions** link `href` with the verified Google Maps URL.

---

## Mobile & Desktop Testing Checklist

Verify across `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, and `1440px`:

- [ ] Zero horizontal overflow at `360px`.
- [ ] All 10 sections render cleanly with consistent spacing and contrast.
- [ ] Mobile navigation opens and closes via button, nav link, outside click, and `Escape`.
- [ ] Service filters display `8` (All), `4` (General), `2` (Dental), and `2` (Skin) items accurately.
- [ ] Department photography stays balanced in both 3-card (`All`) and 1-card (filtered) views.
- [ ] All WhatsApp links encode the selected service name and sample fee correctly.
- [ ] Keyboard `Tab` navigation shows clear focus indicators on every link, filter, and button.
- [ ] Images load cleanly with descriptive alt text and zero console errors.
- [ ] `prefers-reduced-motion` disables smooth scrolling and transitions.
