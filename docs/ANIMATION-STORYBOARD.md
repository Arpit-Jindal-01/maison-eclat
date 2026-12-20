# MAISON ÉCLAT — Animation Storyboard

> **Build status:** implemented through `useScrollScene` (see CLAUDE.md). Deviations from the plan below, made once real assets arrived:
> - 00 Prelude and 01 hero headline stay CSS keyframes (lighter, already timed); hero scroll push-in, copy lift and cursor light are GSAP.
> - 03 Diamond uses the scrubbed film, not an image sequence.
> - 05 Pieces: cards rise in batches; alternate angles, tilt and Quick View are not built (no alternate photography).
> - 06 Atelier is a vertical pinned sequence (not horizontal): four stages, each photograph rising over the last as its text takes over, with a counter and rail. Pinned sections: 2 of 3.
> - 03 Diamond ends with a pearl wash so the plum stage dissolves into Collections.
> - 08 Lookbook: frames drift at six different speeds and photos slide inside their frames; no lightbox yet.
> - Global: header hide/reveal, top progress hairline, chapter indicator (xl) and desktop cursor (ring, View disc, magnetic buttons) are built.

The site is one continuous film in ten scenes. Each scene has a single dominant motion idea; everything else stays still so that idea lands.

**System:** GSAP + ScrollTrigger (scroll/timelines) · Motion (UI state) · Lenis (single smooth scroll, driven by `gsap.ticker`).
**Tokens:** `src/animations/tokens.ts`: `luxe` = expo.out, `silk` = power3.inOut, `settle` = power2.out; durations fast 0.24 / base 0.6 / slow 1.1 / cinematic 1.8s.
**Motion language:** light *arrives* (soft fades, glints), silk *drapes* (clip-path curtains, `silk` ease), gold *settles* (small travel, long decel). Nothing bounces, spins or flashes.

Legend: **Trigger** · **Motion** · **Desktop (≥ lg)** · **Mobile** · **Reduced motion**

---

## 00 · Prelude (overlay, `sections/intro/BrandIntro.tsx`) · plum
- **Stage 02 status:** implemented with CSS keyframes (letters rise, hairline draws, curtain lifts at 2s, unmount at 3s). Stage 03 ports it to a GSAP timeline.
- **Trigger:** page load, once per session (`sessionStorage`), skippable (click / Esc / any key), max 2.8s.
- **Motion:** (hero now a full-bleed film; its headline rises line by line via CSS at `--hero-delay`, after the curtain) wordmark `MAISON ÉCLAT` letters rise from a mask (stagger 0.04, `luxe`). A champagne hairline grows from centre (`drawLine`, origin centre). A diamond glint sweeps once. The plum panel lifts as a curtain (`clip-path inset` bottom → top, `silk`, 1.2s) and reveals the hero, whose image is already scaling 1.15 → 1.
- **Mobile:** same, shorter (2.0s).
- **Reduced motion:** no prelude; hero shown immediately.
- **Tech:** Motion `AnimatePresence` for mount/unmount; inner sequence as a GSAP timeline. Lenis `stop()` during, `start()` after.

## 01 · Hero (`#hero`) · pearl
- **Idea:** *Cinematic push-in.*
- **Trigger:** end of prelude; then scroll from top to hero bottom.
- **Motion:** headline split into lines (GSAP SplitText, lines masked) rises line by line; eyebrow + CTA fade up after. On scroll (scrub): image scales 1 → 1.08 and drifts `yPercent` 0 → 8; headline moves faster upward (parallax layers) and fades to 0.
- **Desktop:** cursor-aware light: a subtle radial highlight follows the pointer over the hero image (fine pointer only, `transform` only).
- **Mobile:** no cursor light; reduced parallax amounts (½).
- **Reduced motion:** static composition, no scrub.

## 02 · The Maison / Editorial intro (`#maison`) · ivory
- **Idea:** *Words light up as you read.*
- **Trigger:** section enters at 70% → leaves at 30%, scrubbed.
- **Motion:** an oversized serif statement (`text-display-md`) split into words; each word's opacity scrubs 0.15 → 1 in reading order. A small portrait image reveals with `maskReveal('up')`. Founding year counter `1924` fades in with the eyebrow.
- **Mobile:** same scrub, fewer words per line; image above text.
- **Reduced motion:** full-opacity text.

## 03 · Fifty-seven facets (`#diamond`) · plum · **pinned**
> **Implemented (asset stage):** the image sequence is replaced by the supplied macro film DIAM-01, scrubbed by `<ScrollVideo>`. Pin length 2.6 viewports: 0–0.12 the frame opens from a slit (`clip-path`, `silk`); 0.12–0.92 the playhead runs from inside the stone out to the finished solitaire while a champagne meter fills; notes Cut → Colour → Clarity → Carat arrive at 0.24 / 0.39 / 0.54 / 0.69; the CTA appears at 0.88. Below 1024px and with reduced motion there is no pin: the film's last frame is shown with every note visible.
- **Idea:** *The diamond turns in the light as you scroll*: the signature moment.
- **Trigger:** pin for ~300% viewport height (desktop), scrub 1.
- **Motion timeline (0 → 1):**
  - 0.00–0.25: diamond fades in from darkness, scale 0.8 → 1; caption "Cut" appears.
  - 0.25–0.50: rotation through image sequence frames (canvas), facet glints; "Clarity".
  - 0.50–0.75: light flare crosses (opacity + translate on a gradient layer); "Colour".
  - 0.75–1.00: diamond settles into a ring setting; "Carat"; CTA "Discover Lumière".
  - Four annotations (the 4Cs) draw hairline leaders (`drawLine`) to points on the stone.
- **Asset strategy:** pre-rendered WebP image sequence (`DIAM-SEQ`, ≤ 120 frames) drawn to `<canvas>`; frames preloaded progressively. Three.js only if a real-time stone becomes a requirement.
- **Mobile:** shorter pin (180%), 60-frame sequence, annotations as a stacked list below.
- **Reduced motion:** no pin; single hero frame with the 4Cs listed.

## 04 · Collections (`#collections`) · pearl
- **Idea:** *Silk curtains part on each house.*
- **Trigger:** each tile at `top 82%`, once.
- **Motion:** asymmetric grid of four collections; each image `maskReveal` with alternating directions (up, left, up, right), inner image settles from 1.12. Titles rise after (0.2s offset). Hover (fine pointer): image scale 1.04, title italicises (font-style swap via class), a gold hairline draws under "Explore".
- **Mobile:** single column, reveals up only.
- **Reduced motion:** visible immediately; hover still changes colour/underline.

## 05 · The Pieces (`#pieces`) · lavender
- **Idea:** *Pick it up and turn it.*
- **Trigger:** cards stagger in (`revealUp`, stagger 0.14).
- **Motion (Motion library):** hover cross-fades to alternate angle (`PROD-xxB`) with a slight scale; metal swatches morph the image tint/variant via `AnimatePresence`; "Add to bag" springs a mini toast; Quick View opens a right-side drawer (`drawer` variant) with focus trap; cart count ticks with layout animation.
- **Desktop:** gentle 3D tilt on card (max 4°, pointer-tracked, `transform` only).
- **Mobile:** horizontal snap carousel (CSS scroll-snap, Lenis-ignored via `data-lenis-prevent`), tap toggles alternate view.
- **Reduced motion:** cross-fades only (Motion `reducedMotion="user"`), no tilt.

## 06 · Atelier (`#atelier`) · ivory · **pinned (desktop)**
- **Idea:** *Follow the piece through the workshop.*
- **Trigger:** pin; horizontal scroll through 4 panels (Sketch → Wax → Setting → Polish), `scrub: 1`, panel count × 100% length.
- **Motion:** track translates on X; each panel's image parallaxes inside its frame; step numbers count up; a progress hairline fills along the bottom.
- **Mobile:** vertical stack, each panel `revealUp`.
- **Reduced motion:** vertical stack, no pin.

## 07 · Campaign "Lumière" (`#campaign`) · plum
- **Idea:** *The film moment.*
- **Trigger:** section enters; video plays only while in view (IntersectionObserver), paused otherwise.
- **Motion:** full-bleed muted loop (`CAMP-01`) with the title `Lumière` in `text-display-2xl` revealed by a clip that expands from a narrow vertical slit to full frame (scrubbed). Pull quote fades in.
- **Mobile:** poster image + lighter loop (or poster only on Save-Data).
- **Reduced motion:** poster image, no autoplay, play button available.

## 08 · Lookbook (`#lookbook`) · pearl
- **Idea:** *Turning pages.*
- **Trigger:** scroll, scrubbed.
- **Motion:** three columns of editorial images move at different speeds (`parallax` amounts −8 / 12 / −4); captions sit in the margin and fade in. Click opens a full-screen lightbox (Motion shared layout `layoutId`).
- **Mobile:** two columns, parallax off; lightbox remains.
- **Reduced motion:** static grid; lightbox cross-fades.

## 09 · The presentation (`#presentation`) · lavender
- Desktop: a sticky frame (CSS `position: sticky`, no GSAP pin) cross-fades closed box → open box → stationery as each chapter crosses the middle of the screen (IntersectionObserver); the active chapter title darkens, a hairline counter fills. Phones/tablets: each chapter carries its own photo with a mask reveal.
- Reduced motion: cross-fade becomes an instant swap. Ends with care guidance (`#care`).

## 10 · The Éclat Journal (`#journal`) · pearl
- Journal photo mask-reveals; heading and lead rise; topic cards rise in sequence. Every entry is marked "Forthcoming".

## 11 · The salon (`#salon`) · ivory
- Wide boutique photo with mask reveal and a slight desktop parallax; consultation CTA; closing statement "Light, held forever." rises under a short champagne hairline.

## 12 · Correspondence & footer (`#contact`) · plum
- **Idea:** *A signature closes the letter.*
- **Motion:** newsletter line draws in; input underline animates on focus; success state (client-side only) swaps copy with `fadeUp`. The monumental wordmark at the foot rises letter by letter when 60% visible, champagne hairline above it.
- **Reduced motion:** static.

---

## Global behaviours
- **Header:** transparent over hero; after 80px becomes pearl with hairline; hides on scroll down, reveals on scroll up (Lenis direction). Motion handles the state change.
- **Cursor follower:** optional, fine pointer only, small champagne ring that grows over interactive media. Never replaces the native cursor for text or form fields.
- **Anchors:** nav links scroll through `useScrollTo()` (Lenis) with header offset.
- **Page progress:** thin champagne hairline at the very top tied to page scroll progress.

## Implementation pattern

```tsx
const ref = useRef<HTMLElement>(null)
useGSAP(() => {
  matchMotion(({ motionOK, isDesktop }) => {
    if (!motionOK) return showInstantly('[data-reveal]')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=300%', pin: isDesktop, scrub: 1 },
    })
    tl.to('.stone', { scale: 1, ease: EASE.linear })
  })
}, { scope: ref })
```

## Performance guardrails
- ≤ 3 pinned sections (diamond, atelier, optionally campaign).
- Animate transform / opacity / clip-path only. Promote layers with `will-change` only while a timeline is active.
- Image sequences drawn to one `<canvas>`, never swapped `<img>` tags.
- Pause off-screen video and canvas work.
- `ScrollTrigger.refresh()` after images that affect height load (or reserve their height so no refresh is needed).
