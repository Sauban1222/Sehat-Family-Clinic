# Performance & Engineering Decision Note

Sehat Family Clinic serves families and older patients in Gujranwala who frequently browse on budget smartphones over slow 3G connections. Every technical and visual choice prioritized fast first paint, clear readability, and dependable tap interactions over decorative bloat.

I deliberately left out heavy animation libraries, carousels, icon packs beyond tree-shaken UI icons, embedded Google Maps iframes, autoplay video, and client-side authentication or databases. An embedded map iframe alone adds hundreds of kilobytes and delays interactivity; a direct Google Maps link gives patients faster turn-by-turn directions at zero payload cost. Likewise, appointment booking uses a lightweight client-side WhatsApp message builder rather than a fragile custom backend, because clinic confirmations happen directly on WhatsApp.

For media, all five photographs were resized to display-matched dimensions, stripped of metadata, and compressed into WebP files totaling 141 KB (down from 3.1 MB of unoptimized JPEGs — over 95% smaller), paired with progressive JPEG fallbacks. The hero image uses `preload` and `fetchpriority="high"`, while below-the-fold images load lazily with explicit `width` and `height` attributes to prevent layout shift.

Typography is limited to two lean Google Fonts (`Plus Jakarta Sans` and `DM Sans`) with only essential weights, `preconnect`, and `display=swap`. Body copy stays at 18px minimum, every tap target is at least 48px tall, no information is hidden behind hover, and focus rings switch between royal blue and white to preserve contrast across light and dark sections.
