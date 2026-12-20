# MAISON ÉCLAT — Asset Licences

A record of where every shipped asset came from and what we are allowed to do with it. **An asset with no entry here must not ship.** Competition judges may ask; this file is the answer.

## Rules
- Store every asset locally in the repo; never hot-link.
- One row per source file (derived sizes/formats share the row).
- For AI-generated assets record the tool, model/version, date and a short prompt summary; confirm the tool's terms permit commercial/competition use.
- For stock: record the page URL of the licence (not the image CDN URL), photographer, and licence name.
- Do not use imagery with identifiable real jewellery brands, logos or trademarked designs.
- Brand "Maison Éclat" and all product names are fictional and created for this project.

## Fonts & libraries

| Asset | Source | Licence | Notes |
|---|---|---|---|
| Cormorant Garamond (variable) | `@fontsource-variable/cormorant-garamond` (Christian Thalmann / Catharsis Fonts) | SIL Open Font License 1.1 | Self-hosted woff2 |
| Manrope (variable) | `@fontsource-variable/manrope` (Mikhail Sharanda) | SIL Open Font License 1.1 | Self-hosted woff2 |
| Lucide icons | `lucide-react` | ISC | |
| GSAP + ScrollTrigger (+ SplitText when added) | `gsap` | GSAP Standard "No Charge" licence | Free incl. bonus plugins since 3.13 |
| Lenis | `lenis` | MIT | |
| Motion | `motion` | MIT | |
| React, Vite, Tailwind CSS | npm | MIT | |

## Visual assets

| ID(s) | File(s) | Source / creator | Licence | Proof / reference | Date added |
|---|---|---|---|---|---|
| ICON-MONO | `public/favicon.svg` | Created in-house for this project | Project-owned | n/a | 2026-12-20 |
| HERO-02, PROD-01…08, EDIT-01…04, CRAFT-01 | `public/assets/images/**` (originals in `assets-src/images/`) | Supplied by the project owner on 2026-12-20. The images carry Google Gemini's visible sparkle mark, so they appear to be generated with Google Gemini. `solitaire.png` came from the owner's `ring-01.png`. | Owner-supplied. **To confirm:** the generator's terms allow use in this competition | Visible mark removed from the 8 stills that carried it (see note below); originals kept unmodified in `assets-src/images/` | 2026-12-20 |
| BRAND-01…05 | `public/assets/images/brand/{packaging-01,packaging-02,brand-stationery-01,journal-01,boutique-01}{,-640}.webp` (originals in `assets-src/images/`) | Supplied by the project owner on 2026-12-20 as attachments. They carry the same Gemini sparkle mark, so they appear to be generated with Google Gemini. | Owner-supplied. **To confirm:** as above | Visible mark removed (BRAND-03 and BRAND-05 with hand-set fits in `FIXED`, `scripts/optimise-assets.py`); originals kept unmodified | 2026-12-20 |
| HERO-01 (since 2026-12-20) | `public/assets/videos/hero/maison-reel.*` (original in `assets-src/videos/maison-reel.mp4`) | Supplied by the project owner on 2026-12-20 via WhatsApp; carries the Gemini sparkle, plus a second one baked into the salon shots | Owner-supplied. **To confirm:** as above | Reframed to a 720×404 crop that contains neither mark; nothing painted. Replaces `silk-parure.mp4`, whose original is kept in `assets-src/videos/` | 2026-12-20 |
| DIAM-01, CRAFT-02, CAMP-01 (and the former HERO-01) | `public/assets/videos/**` (originals in `assets-src/videos/`) | Supplied by the project owner on 2026-12-20 as `gemini_generated_video_*.mp4` (Google Gemini video generation) | Owner-supplied. **To confirm:** as above | Visible mark removed from every frame; CRAFT-02 starts 2.5 s in (see note below); originals kept unmodified in `assets-src/videos/` | 2026-12-20 |

Notes
- Derived files (640w WebP, re-encoded MP4/WebM, posters, the PROD-04 crop) are produced by `scripts/optimise-assets.py` and share their source's row.
- **Visible mark removed at the owner's request (2026-12-20).** `scripts/watermark.py`, run by `optimise-assets.py`, reverses the sparkle's alpha blend (a white star, 120 px from the bottom-right corner) so the real pixels underneath are restored rather than painted over. Applied to the 8 stills that carried it (atelier-bench, flatlay-marble, fleur-bangle, model-lavender-pendant, model-plum-drops, pear-drops, studs, tennis-bracelet) and to every frame of the 4 films; the other 4 stills never had it and are byte-identical copies. In CRAFT-02's first ~2.3 s the mark is part of the scene itself (it moves with the camera), so that film starts at frame 60 instead.
- Only the **visible** mark was removed. Any invisible provenance watermark the generator embeds (e.g. Google SynthID) is untouched, and these remain AI-generated assets: say so if the competition asks how imagery was made. The licence point above still needs confirming.
- The people shown in EDIT-02 and EDIT-03 appear to be generated, not photographed. If either depicts a real person, a model release is required before publishing.
- Original audio tracks in the four videos were removed in the served files. They were not reviewed and are not used.
- Retired: the code-drawn SVG jewellery illustrations (`JewelArt`, `gems`) and `DiamondDiagram`, which were used until real assets existed, have been deleted.

## Template for new rows
```
| HERO-03 | public/assets/images/hero/hero-03-{640,2560}.webp | Photographer Name via Unsplash | Unsplash License | https://unsplash.com/photos/<id> | YYYY-MM-DD |
```
