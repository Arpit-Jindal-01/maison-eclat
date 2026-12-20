# MAISON ÉCLAT — Project Rules

Competition entry: a premium jewellery e-commerce **experience**. Judged on UI, design, creative animation and overall experience. **No backend, no real checkout.** Every interaction is front-end only and may be simulated.

Read before working:
- `docs/DESIGN-SYSTEM.md`: tokens, type, colour, components
- `docs/ANIMATION-STORYBOARD.md`: what moves, when, and why, section by section
- `docs/ASSET-MANIFEST.md`: every image/video the site needs, with ids
- `docs/ASSET-LICENSES.md`: provenance of every shipped asset

## Commands

```bash
npm install          # install
npm run dev          # dev server → http://localhost:5173
npm run build        # tsc -b (type-check) + vite build → dist/
npm run lint         # oxlint
npm run preview      # serve dist/
```

Before saying any work is done: `npm run build` and `npm run lint` must both pass, and the page must be checked in a browser with no console errors.

## Stack

| Concern | Tool | Notes |
|---|---|---|
| UI | React 19 + TypeScript (strict) | function components only |
| Build | Vite 8 | alias `@/` → `src/` |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | tokens in `src/styles/tokens.css` via `@theme` |
| Scroll animation | GSAP + ScrollTrigger + `@gsap/react` | timelines, pinning, scrubbing |
| UI transitions | Motion (`motion/react`) | menus, drawers, hover cards, presence |
| Smooth scroll | Lenis (`lenis/react`) | one instance, driven by GSAP ticker |
| Icons | lucide-react | stroke 1.25–1.5, size 16–20 |
| Fonts | `@fontsource-variable` Cormorant Garamond + Manrope | self-hosted, no Google Fonts requests |

Three.js / React Three Fiber are **not installed**. Add them only for a concrete 3D requirement (e.g. a real-time diamond in the reveal section) that a video/image sequence cannot satisfy, and document the decision here.

## Architecture

```
src/
  app/App.tsx              composition root: MotionConfig → Store → SmoothScroll → Router → pages + overlays
  app/routes.ts, router.tsx  tiny History-API router: `/` (HomePage) and `/piece/:id` (lazy ProductPage); unknown → NotFound
  pages/                   home/HomePage (the sections), product/ProductPage + Gallery (magnifier), NotFound
  main.tsx                 entry: fonts, global CSS, render
  styles/
    tokens.css             @theme design tokens (colour, type, spacing, layout, breakpoints, motion)
    base.css               element defaults + custom utilities (container-luxe, eyebrow, …)
    components.css         Sheet (<dialog>) transitions, stage light, intro keyframes, field underline
    index.css              import order: tailwind → lenis.css → tokens → base → components
  animations/
    gsap.ts                ONLY place plugins are registered; import gsap/ScrollTrigger/useGSAP from here
    tokens.ts              DURATION / EASE / BEZIER / STAGGER / DISTANCE (mirror of CSS tokens)
    matchMotion.ts         gsap.matchMedia wrapper: { motionOK, reduced, isDesktop }
    presets.ts             revealUp, maskReveal, parallax, drawLine, showInstantly
    motion-presets.ts      Motion variants/transitions (fadeUp, drawer, staggerChildren…)
    scroll/SmoothScroll.tsx  Lenis ↔ GSAP ticker ↔ ScrollTrigger sync
    index.ts               barrel
  hooks/                   useMediaQuery, usePrefersReducedMotion, useReveal, useScrollTo
  components/
    ui/                    Button, Container, DisplayHeading, Eyebrow, IconButton, Sheet (native <dialog>)
    layout/                Section, SkipLink
    media/                 Photo (srcset + fade-in), AmbientVideo (muted loop + pause + still fallback),
                           ScrollVideo (scroll-scrubbed playhead, lazy, poster/error/mobile fallback), ArtPlaceholder
    art/                   Stage (toned surface behind photography)
    navigation/            SiteHeader, MobileMenu, SearchSheet, BagSheet, Wordmark
  state/                   StoreProvider (store.tsx) + useStore/context (context.ts): overlays + demo bag
  sections/<name>/         one folder per page section (may hold sub-components + local data)
  data/                    types.ts, site.ts (SECTIONS, NAV, BRAND), collections.ts, products.ts (8 pieces), content.ts (all section copy),
                           assets.ts (PHOTOS / FILMS registry: every served image and video)
  lib/                     cn, breakpoints
public/assets/             served media: images/{hero,products,editorial,textures}, videos/{hero,scroll,craftsmanship,campaign}, models, audio
assets-src/                untouched originals (never served); input to scripts/optimise-assets.py
scripts/optimise-assets.py builds public/assets from assets-src (Pillow + ffmpeg)
docs/                      design system, storyboard, asset manifest, licences
```

### Conventions
- **Sections** live in `src/sections/<kebab-name>/<PascalName>.tsx`, are exported from `src/sections/index.ts`, render a `<Section id tone>` root and give their heading `id={`${id}-title`}`. Section ids, order and tone come from `SECTIONS` in `src/data/site.ts`.
- **Content** (copy, products, collections) lives in `src/data`, typed by `src/data/types.ts`. No hard-coded catalogue data inside components.
- **Components**: named exports, props typed inline or as `XProps`, `className` passthrough merged with `cn()`. Use `ref` as a prop (React 19), not `forwardRef`.
- **Styling**: Tailwind utilities using brand tokens (`bg-pearl`, `text-plum-900`, `py-section`, `text-display-xl`, `ease-luxe`). The default Tailwind palette is removed on purpose; if a colour is missing, add a token, never use an arbitrary hex in JSX.
- **Imports**: `@/…` for anything outside the current folder.
- Files: components PascalCase, hooks `useX.ts`, everything else camelCase/kebab.

## Current stage
Stages 03–06 are complete (assets, motion system, interactions, audit).

**Motion.** Every section calls `useScrollScene(ref, setup?)` (`src/hooks/useScrollScene.ts`): shared markers `data-rise` (opacity + y, never `visibility`, so unrevealed links stay focusable), `data-mask="up|down|left|right"` (+ inner `data-media`), `data-line`, `data-parallax="n"` (desktop), all inside `matchMotion`. Signature moves: page-load sequence (header wordmark slit → hero film opening → headline lines → lead → CTAs; CSS keyframes keyed to `--hero-delay` set in `introState.ts`), hero push-in + cursor light, story word scrub, **pin 1** diamond film scrub ending in a pearl wash into Collections, **pin 2** craftsmanship four-stage sequence (Inspiration → Design → Craftsmanship → Masterpiece; layout switched by `data-pinned`, plain list on tablet/phone/reduced motion), campaign slit title, lookbook depth drift, footer wordmark. Global: header hides on scroll down, `ScrollProgress`, `SectionIndicator` (xl), `Cursor` (desktop fine pointer: trailing ring, "View" disc over `data-cursor`, magnetic pill buttons via `data-magnetic`).

**Routing.** `/piece/:id` is a full product page (lazy chunk). Same-site links are intercepted in the capture phase (before Lenis); a `#section` link from a product page goes home then scrolls. Back/forward restore the scroll position. Page changes use the View Transitions API when motion is allowed. Hosts must serve index.html for unknown paths (`public/_redirects`). The brand intro plays only when a visit starts on `/`, has a visible Skip, and never with reduced motion.

**Honesty rules for copy** (from the owner's brief): no invented founder, founding date, city, address, certifications, delivery/returns/engraving promises, reviews or trust badges. Prices come only from `products.ts`. Checkout is disabled and labelled. The consultation form POSTs JSON to `VITE_CONSULTATION_ENDPOINT` only if set; otherwise it says plainly that nothing was sent. Journal entries are topics marked "Forthcoming" until a real article exists.

**Shop state** (`src/state`): bag and wishlist persist in localStorage (`persist.ts`, validated on load, synced across tabs); overlays incl. `quickview`, `wishlist`, `consult`, bag lines keyed by product + metal with quantities, wishlist, and a `notice` shown by `<Notice>` (polite live region). Quick view (`QuickView.tsx`) = gallery (product shot + any lookbook photo of the piece), metal choice, add to bag, wishlist. Products filter by category.

**Performance.** Overlays are `React.lazy` chunks; Motion's features load through `LazyMotion` (`animations/motion-features.ts`), so components use `m.*`, never `motion.*`, and no layout animations. Films attach sources only within one screen of the viewport. Initial JS ≈ 151 kB gzip. Never re-export the lazy overlays from `components/navigation/index.ts`: that pulls them back into the first chunk.

**Not built, by decision:** 3D (no model in `public/assets/models`; a generated diamond would look cheap), audio (no licensed track in `public/assets/audio`).

Overlays (menu/search/bag) are native `<dialog>` via `Sheet`: platform focus containment, Escape, focus return; `Sheet` pauses Lenis while open. Only one overlay is open at a time (`useStore().overlay`). `Sheet` reports `onClose` only for platform closes (Escape): reporting the programmatic close would cancel the overlay that is replacing it.

## Animation rules
1. **GSAP owns scroll** (ScrollTrigger, pinning, scrub, timelines). **Motion owns UI state** (mount/unmount, hover, layout, drawers). Never animate the same property of the same element with both.
2. **One smooth scroll**: `<SmoothScroll>` only. No `scroll-behavior: smooth`, no second Lenis, no other scroll library. Programmatic scrolling goes through `useScrollTo()`.
3. Always create GSAP animations inside `useGSAP(() => …, { scope })` so they're reverted on unmount (StrictMode-safe). Wrap in `matchMotion()` to branch on reduced motion and breakpoint.
4. Use tokens from `@/animations/tokens`, never ad-hoc eases/durations. Defaults: reveal = `expo.out` 1.1s, mask = `power3.inOut` 1.8s, hover = `power2.out` 0.24s.
5. Animate only `transform`, `opacity`, `clip-path`, `filter` (sparingly). Never animate layout properties (`top`, `width`, `height`, `margin`).
6. Elements revealed by GSAP carry `data-reveal`; they're hidden by CSS only when `html.js-motion` is set (motion allowed), so no-JS and reduced-motion users always see content.
7. **Reduced motion**: Lenis is not mounted, Motion uses `reducedMotion="user"`, GSAP branches via `matchMotion`. Scrubbed/pinned sequences must have a static, fully legible fallback.
8. Never use ScrollTrigger `once: true`: an already-passed once-trigger kills itself inside `ScrollTrigger.refresh()` and corrupts the trigger list when the breakpoint or motion preference changes. Use `toggleActions: 'play none none none'`. `matchMotion` rebuilds re-matched scenes one frame later for the same reason.
9. Every animation must earn its place: it should reveal hierarchy, convey material (light, weight, silk) or guide attention. Restraint is the luxury signal.

## Design direction (summary — full detail in DESIGN-SYSTEM.md)
- Palette: pearl white, warm ivory, lavender, deep plum, champagne gold. Plum is the ink. Gold is an accent, never a fill for large areas.
- Display: Cormorant Garamond (light 300 + italic accents). UI/body: Manrope.
- Editorial layouts: asymmetric 12-column grids, generous negative space, oversized serif against tiny tracked labels.
- **Avoid**: generic store templates, heavy gradients, neon, glassmorphism stacks, grey drop shadows, repeated card grids, gratuitous motion, generic "AI" aesthetics (purple-blue gradients, glowing blobs, emoji icons).

## Quality rules
- Mobile-first responsive at every stage (test 375, 768, 1024, 1440, 1920).
- Semantic HTML: one `<h1>` (hero), sections labelled via `aria-labelledby`, real `<button>`/`<a>`, `<nav>`, `<main id="main">`, `<footer>`.
- Keyboard: visible `:focus-visible` ring, logical tab order, Escape closes overlays, focus trapped in drawers/modals and returned on close.
- Colour contrast AA: body text `ink` / `ink-muted` on pearl/ivory; on plum use `pearl` / `lavender-200`. `champagne-400` is decorative only; use `champagne-600` for small gold text on light surfaces.
- **No fake/remote image URLs**: local assets only, served from `public/assets/` and referenced through `PHOTOS` / `FILMS` in `src/data/assets.ts` (never a raw path in a component). Add originals to `assets-src/` and re-run `python3 -I scripts/optimise-assets.py` (it also strips the generator's visible corner mark via `scripts/watermark.py`: add a new marked still to `MARKED`); never upscale. Until an asset exists use `<ArtPlaceholder assetId>`. Every shipped asset must be logged in ASSET-LICENSES.md.
- **Video**: background films use `<AmbientVideo>` (muted, plays only on screen, visible pause control, still fallback for reduced motion / Save-Data / errors). Scroll-driven films use `<ScrollVideo>` owned by a section's pinned ScrollTrigger.
- No new dependency without a written reason. No backend, no API calls.

## Performance budget
- JS ≤ 180 kB gzip on initial load (currently ~151 kB). Lazy-load heavy sections (`React.lazy`) and any future 3D.
- LCP < 2.5s on mid-range mobile; hero image `priority`, everything else lazy.
- CLS ≈ 0: every image reserves its box (`width`/`height` or `aspect-ratio`).
- Images: AVIF + WebP, ≤ 2560px wide, hero ≤ 350 kB, cards ≤ 120 kB. Image sequences: ≤ 120 frames, WebP, preloaded progressively.
- Video: H.264 + VP9/AV1, muted, `playsinline`, poster frame, ≤ 4 MB per loop.
- Pin sparingly (≤ 3 pinned sections; 2 used: diamond, craftsmanship). Kill/revert triggers on unmount. Use `will-change` only during animation.
- Call `ScrollTrigger.refresh()` after anything that changes layout height (fonts already handled).
