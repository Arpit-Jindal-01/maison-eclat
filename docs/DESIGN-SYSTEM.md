# MAISON ÉCLAT — Design System

Source of truth for values: `src/styles/tokens.css` (CSS) and `src/animations/tokens.ts` (JS motion). This document explains intent and usage. If the two ever disagree, fix the code and this file together.

## 1. Brand idea

**"Light, held forever."** Maison Éclat is a (fictional) Parisian house founded in 1924. The site should feel like turning the pages of a printed campaign book in a quiet salon: slow, confident, luminous. We sell light: the stone catching it, the metal warming it, the skin wearing it.

Three words: **luminous · restrained · tactile.**

Reference territory: luxury fashion editorials, high-jewellery print campaigns, cinematic macro product film. Not: marketplace grids, discount banners, SaaS landing pages.

## 2. Colour

| Token | Hex | Role |
|---|---|---|
| `pearl` | `#FBF9F6` | Page background. Default surface. |
| `ivory` | `#F4EEE4` | Warm alternate surface (editorial, atelier). |
| `ivory-deep` | `#E9E0D2` | Hairlines and pressed states on ivory. |
| `lavender-50 … 500` | `#F6F3FA` → `#9C88C2` | Atmosphere: product stages, soft panels, selection. Use 50–200 for surfaces, 300–500 for details only. |
| `plum-500 … 950` | `#6B4A7E` → `#1A0D21` | Ink and depth. `plum-900` is body text; `plum-950` is the dark-section background. |
| `champagne-100 / 200` | `#F3E8D4` / `#E6D2AE` | Soft gold tints (badges, highlights on dark). |
| `champagne-400` | `#C8A46B` | Gold accent: lines, glints, icons on dark. **Decorative only on light surfaces.** |
| `champagne-600` | `#82632F` | Gold for small text on light surfaces (AA). |

Semantic aliases: `surface`, `surface-alt`, `surface-inverse`, `ink`, `ink-muted`, `ink-inverse`, `line`, `line-inverse`, `accent`, `focus`.

**Proportion rule (per viewport):** ~70% pearl/ivory, ~20% lavender tints or plum (dark sections), ≤10% gold. Gold is never a large fill, never a gradient background.

**Rhythm of tone across the page:** plum (prelude) → pearl (hero) → ivory (maison) → plum (diamond) → pearl (collections) → lavender (pieces) → ivory (atelier) → plum (campaign) → pearl (lookbook) → plum (footer). Alternating light and dark paces the story like chapters.

### Contrast (WCAG 2.2, measured)
| Pair | Ratio | Use |
|---|---|---|
| plum-900 on pearl | 15.9 : 1 | body, headings |
| ink-muted on pearl / ivory | 5.6 / 5.1 : 1 | secondary copy |
| champagne-600 on pearl / ivory | 5.3 / 4.8 : 1 | small gold labels |
| champagne-400 on pearl | 2.2 : 1 | **decorative only** |
| champagne-400 on plum-950 | 8.0 : 1 | gold text on dark ✔ |
| lavender-200 on plum-950 | 13.0 : 1 | secondary copy on dark |

## 3. Typography

| Role | Family | Weight | Notes |
|---|---|---|---|
| Display | Cormorant Garamond (variable) | 300 (light), italic 400 for emphasis | Fallbacks: Bodoni Moda, Georgia. Wrap emphasis in `<em>` and it becomes italic automatically in `DisplayHeading`. |
| Interface & body | Manrope (variable) | 400 body, 500 labels/buttons | Fallback DM Sans, system UI. |

Both are self-hosted through `@fontsource-variable` (no third-party font requests).

### Scale (fluid, 375 → 1920px)
| Utility | Range | Leading | Tracking | Typical use |
|---|---|---|---|---|
| `text-display-2xl` | 60 → 192px | 0.88 | −0.03em | Hero wordmark / campaign title |
| `text-display-xl` | 48 → 136px | 0.92 | −0.025em | Section titles |
| `text-display-lg` | 40 → 96px | 0.98 | −0.02em | Sub-chapter titles |
| `text-display-md` | 32 → 64px | 1.04 | −0.015em | Editorial statements |
| `text-display-sm` | 26 → 40px | 1.12 | — | Product names, pull quotes |
| `text-lead` | 18 → 22px | 1.6 | — | Intro paragraphs |
| `text-body` | 15 → 17px | 1.7 | — | Body copy |
| `text-caption` | 13px | 1.5 | — | Captions, meta |
| `eyebrow` (utility) | 11px | 1.4 | 0.28em, uppercase | Section labels, nav, buttons (12px) |

Rules:
- Maximum two sizes of display type per viewport. Contrast comes from *scale*, not from weight or colour.
- Body measure ≤ `max-w-prose` (38rem). Headlines use `text-wrap: balance`, paragraphs `pretty`.
- Numerals in labels use `tabular-nums` (e.g. section index `04`).
- Never set display type in all caps; never track the serif positively.

## 4. Space & layout

- Base grid: Tailwind's 0.25rem scale.
- Named rhythm tokens:
  - `gutter`: 20 → 72px horizontal page padding (`px-gutter`)
  - `section`: 96 → 224px vertical section padding (`py-section`)
  - `section-sm`: 64 → 128px
  - `stack`: 24 → 48px between related blocks (`gap-stack`)
  - `header`: 72px header height / scroll offset
- Containers: `container-luxe` (max 1440 + gutters), `container-wide` (max 1760), `max-w-prose` (38rem), `max-w-narrow` (52rem).
- Grid: 4 columns mobile, 12 columns from `lg`. Compose asymmetrically (7/5, 5/1/6, offset starts with `col-start-*`). Avoid repeating the same layout in consecutive sections.
- Full-bleed media is allowed to break the container; type should not.

## 5. Breakpoints

Mobile-first (`min-width`). Mirrored in `src/lib/breakpoints.ts` for JS (`mq.up('lg')`).

| Name | px | Target |
|---|---|---|
| (base) | 0 | phones 360–479 |
| `xs` | 480 | large phones |
| `sm` | 640 | phablets / small tablets portrait |
| `md` | 768 | tablets |
| `lg` | 1024 | small laptops, **desktop motion begins** (pinning, horizontal scroll) |
| `xl` | 1280 | desktop |
| `2xl` | 1536 | large desktop |
| `3xl` | 1920 | cinema displays |

Pinned/horizontal scroll sequences run from `lg` up; below it they collapse into vertical stacked layouts.

## 6. Shape, line, elevation

- Radii: `xs` 2px, `sm` 4px, `md` 8px, `pill` for buttons. Imagery is square-cornered or arched (CSS `border-radius: 999px 999px 0 0` for an arch motif); never generic 16px rounded cards.
- Lines: 1px hairlines at 12–18% ink (`border-line`, `hairline` utility). Champagne rule (`rule-champagne`) for ceremonial dividers only.
- Shadows: `shadow-soft`, `shadow-lift`: warm plum-tinted, large blur, low opacity. Use only for lifted interactive elements (quick-view, cart drawer). No shadows on static cards.
- Texture: optional ≤ 4% film grain over dark sections (`--grain-opacity`), from a local tiling asset.

## 7. Iconography

lucide-react, stroke width 1.25 (≤20px) or 1.5, `aria-hidden` when decorative, always paired with text or an `aria-label`. Gold icons only on dark surfaces.

## 8. Components (foundation)

| Component | Path | Notes |
|---|---|---|
| `Section` | `components/layout/Section.tsx` | Root of every page section: `id`, `tone` (`pearl`/`ivory`/`lavender`/`plum`), `padded`, labelled by `${id}-title`. |
| `Container` | `components/ui/Container.tsx` | `width="content" \| "wide"`, polymorphic `as`. |
| `Eyebrow` | `components/ui/Eyebrow.tsx` | Index + hairline + label; tones `ink`, `inverse`, `gold`. |
| `DisplayHeading` | `components/ui/DisplayHeading.tsx` | Semantic `as` decoupled from visual `size`. |
| `Button` | `components/ui/Button.tsx` | Variants `primary`, `outline`, `inverse`, `link`; `<a>` when `href` given; optional trailing `icon` nudges on hover. |
| `ResponsiveImage` | `components/media/ResponsiveImage.tsx` | AVIF → WebP → fallback, reserved box, lazy by default, `priority` for LCP. |
| `ArtPlaceholder` | `components/media/ArtPlaceholder.tsx` | Placeholder keyed to an `ASSET-MANIFEST` id until the asset exists. |
| `SkipLink` | `components/layout/SkipLink.tsx` | First focusable element. |

Planned (Stage 02+): SiteHeader (transparent → solid on scroll), MobileMenu (Motion drawer), ProductCard, MetalSwatch, QuickView, CartDrawer (simulated), CursorFollower (fine pointer only), Marquee, NewsletterForm (client-side validation only).

## 9. Interaction states

| State | Treatment |
|---|---|
| Hover (fine pointer) | 240–600ms `ease-settle`/`ease-luxe`; colour inversion on buttons, image scale 1.00 → 1.04, underline draws left → right. |
| Focus | 1.5px plum outline, 4px offset, never removed. |
| Active | No bounce. Slight opacity (0.85) only. |
| Disabled | 40% opacity, no pointer events. |
| Touch | No hover-dependent information; every hover reveal has a tap/visible equivalent. |

## 10. Voice

Short, sensory, assured. French accents sparingly (Maison, Atelier, Lumière). No exclamation marks, no urgency ("Hurry!", "Sale"). Prices shown quietly, in the caption style.
