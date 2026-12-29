# Performance & Engineering Decision Note

Sehat Family Clinic serves families and older visitors who often browse on budget Android phones and slow 3G connections. Every technical decision prioritized fast first paint, effortless readability, and dependable interactions over decorative complexity.

Heavy JavaScript frameworks, CSS component libraries, icon kits, embedded map iframes, and autoplay media were deliberately excluded. A focused family clinic website does not require megabytes of client-side runtime code. Writing semantic HTML5, one clean stylesheet, and a small vanilla ES6 script keeps parsing near-instant and ensures service names and fees remain accessible even if scripts fail.

All five clinic photographs were resized to display-matched dimensions, stripped of metadata, and compressed into modern WebP assets totaling just 167 KB alongside progressive JPEG fallbacks. Below-the-fold images use lazy loading with explicit dimensions to eliminate layout shifts, while the hero image prioritizes immediate fetch.

Typography pairs only two lean Google Fonts (`Fraunces` for warm, reassuring headings and `Plus Jakarta Sans` for crisp legibility) with minimal weights, `preconnect`, `display=swap`, and system fallbacks. Body text stays at or above 18px with strong botanical-teal-on-alabaster contrast.

Animations are limited to subtle color and underline transitions that respect `prefers-reduced-motion`. Together, these choices deliver a calm, trustworthy healthcare experience that opens swiftly on constrained mobile connections.
