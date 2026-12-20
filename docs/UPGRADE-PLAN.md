# Premium experience upgrade: audit and plan (2026-12-20)

## Audit
- **Architecture:** a single-page React 19 + Vite app, one scroll of nine sections, no router. GSAP/ScrollTrigger and Lenis handle scroll; Motion (`m.*` via LazyMotion) handles UI state. Overlays are native `<dialog>` sheets.
- **Shop state** (`src/state`): bag lines keyed by product + metal with quantities, a wishlist, quick view and a toast. All of it is **in memory only**, so it is lost on reload. There is no wishlist view, and the wishlist count isn't shown.
- **Products:** 8 pieces with real prices, stone and metal labels, but no SKU. Each has one product photograph. Some appear in lookbook or flat-lay photos.
- **Intro:** a plum curtain with the wordmark, once per session, skipped for reduced motion. It has **no visible skip control**, and the whole curtain is `aria-hidden`.
- **Copy that breaks the new brief:**
  - Invented heritage: founder, "1924", "for a century", named directors and setters.
  - An unverifiable location: "Paris atelier", plus an address, phone and hours.
  - Unsupported promises: "complimentary delivery, engraving and the lavender case", "4 to 6 weeks".
  - A newsletter that claims to have sent a letter.
  - Footer links that lead nowhere.
- **New assets:** five owner-supplied photographs (packaging ×2, stationery, journal, boutique). Each carries the generator's corner mark.

## Plan
1. **Assets:** add the five photos through `scripts/optimise-assets.py`, with the mark removed, into `images/brand/`.
2. **Routing:** a tiny History-API router, with no dependency. `/piece/:id` opens a lazy product page. Section anchors still work, and route changes use the View Transitions API where supported. `public/_redirects` gives static hosting an SPA fallback.
3. **Product page:** gallery with magnification, details, metal choice, add to bag, wishlist, care, packaging, an ordering note (checkout isn't available), and related pieces.
4. **Persistence:** save the bag and wishlist in `localStorage` (validated, synced across tabs). Add a wishlist sheet with a count in the header and an empty state.
5. **Consultation:** a validated form in a sheet. It POSTs to `VITE_CONSULTATION_ENDPOINT` when that is set; otherwise it says plainly that nothing was sent.
6. **New sections:**
   - The Presentation: packaging, ribbon, stationery and care.
   - The Éclat Journal: topics marked as forthcoming placeholders.
   - The Salon: the boutique image, a consultation entry and the closing brand statement.
7. **Copy:** remove invented heritage, people, location and promises, rewriting with restraint.
8. **Intro:** a visible skip button, a soft light sweep, and playing only on the home page.
9. **Test:** 360, 390, 768, 1280 and 1440 px, keyboard, reduced motion, console, build and lint.
