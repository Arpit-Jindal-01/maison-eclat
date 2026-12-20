# MAISON ÉCLAT — Asset Manifest

Every image and video the site uses or still needs, keyed by id. **Nothing is hot-linked.** Originals live untouched in `assets-src/`; `scripts/optimise-assets.py` builds the served files into `public/assets/`; `src/data/assets.ts` is the typed registry components read from (`PHOTOS`, `FILMS`).

Status: `in use` · `in use (limited)` = shipped but below the ideal spec · `needed` = not yet supplied (the site has a working fallback) · `optional`.

## Pipeline
```bash
python3 -I scripts/optimise-assets.py   # needs Pillow (WebP) + ffmpeg (libx264, libvpx-vp9)
```
- **Images:** WebP originals are copied unchanged as the large size (no second lossy pass, never upscaled); a 640w WebP (q80) is generated for phones; the PNG original is encoded once at q88. `<Photo>` serves a `640w` / native-width `srcset` with reserved dimensions and a fade-in on decode.
- **AVIF is not generated** on purpose: every original except one is already lossy WebP, and re-encoding to AVIF would trade visible detail for a few kB. Supply lossless masters (PNG/TIFF) and AVIF can be added in one line.
- **Videos:** audio stripped (all are ambient/background), H.264 MP4 + VP9 WebM, `faststart`, WebP poster from frame 0. The scroll-scrubbed film uses a 4-frame GOP so seeking is cheap; MP4 only.

Total served: images ≈ 1.5 MB (product cards 36–128 kB full / 12–28 kB phone), videos ≈ 11 MB across four films (each ≤ 2.5 MB per format; a browser downloads one format per film, lazily).

## Art direction (applies to all)
Soft, directional warm light with lavender fill; pearl/ivory paper, lavender silk, white marble, plum velvet; champagne/rose gold with white diamonds; generous negative space; no real-brand logos.

## Inventory: in use

Original files were copied, not moved; nothing in their original location was renamed or modified.

| ID | Served file(s) under `public/assets/` | Source original | Native px | Used in | Status |
|---|---|---|---|---|---|
| HERO-01 | `videos/hero/maison-reel.{mp4,webm}`, `-poster.webp` | owner video sent via WhatsApp 2026-12-20 (`assets-src/videos/maison-reel.mp4`, 848×478): salon, solitaire, line bracelet, pear drops | 1088×612, 10s, no audio (full-quality Gemini cut `maison-reel-hd.mp4` from 2026-12-20; reframed to exclude the corner mark, see CROP in optimise-assets.py) | Hero, full-bleed film | in use |
| HERO-02 | `images/hero/hero-still{,-640}.webp` | pasted image: rose gold pear cluster ring on plinth | 1122×1402 | Hero still for phones, reduced motion, Save-Data, errors | in use |
| DIAM-01 | `videos/scroll/diamond-reveal.mp4`, `diamond-reveal-poster.webp`, `diamond-reveal-end.webp` | `gemini_generated_video_82130093.mp4` (macro pull-back from inside the stone to the ring) | 1280×720, 10s | Diamond: pinned, scroll-scrubbed; the end frame is the phone/reduced-motion still | in use |
| CRAFT-02 | `videos/craftsmanship/atelier-setting.{mp4,webm}`, `-poster.webp` | `gemini_generated_video_f7691ba5.mp4` | 1280×720, 7.5s (first 2.5s cut: the mark is in the scene there) | Craftsmanship, main film | in use |
| CAMP-01 | `videos/campaign/marble-flatlay.{mp4,webm}`, `-poster.webp` | `gemini_generated_video_ba1ef691.mp4` | 1280×720, 10s | Campaign film frame | in use |
| PROD-01 | `images/products/solitaire{,-640}.webp` | `ring-01.png` (the six-claw solitaire) | 1254×1254 | Lumière Solitaire (featured), Lumière collection tile, campaign list | in use |
| PROD-02 | `images/products/studs{,-640}.webp` | pasted: round brilliant studs | 1024×1024 | Lumière Studs | in use |
| PROD-03 | `images/products/pear-cluster-ring{,-640}.webp` | pasted: pear cluster ring on a marble plinth | 1122×1402 | Aube Cluster Ring (featured), Look 05 | in use |
| PROD-04 | `images/products/pear-pendant{,-640}.webp` | 540×540 crop of the marble flat lay (EDIT-04) | 540×540 | Aube Pear Pendant | in use (limited: crop, small) |
| PROD-05 | `images/products/pear-drops{,-640}.webp` | pasted: stud and pear drop earrings | 1024×1024 | Nuit Pear Drops | in use |
| PROD-06 | `images/products/fleur-bangle{,-640}.webp` | pasted: hinged bangle with a flower cluster | 1024×1024 | Nuit Fleur Bangle | in use |
| PROD-07 | `images/products/tennis-bracelet{,-640}.webp` | pasted: line bracelet | 1024×1024 | Voile Rivière, Look 06 | in use |
| PROD-08 | `images/products/garland-necklace{,-640}.webp` | pasted: garland necklace on lavender silk | 1672×941 | Voile Guirlande, Voile collection tile, Look 02 | in use |
| EDIT-01 | `images/editorial/atelier-bench{,-640}.webp` | pasted: hands at the bench under a lamp | 1344×756 | Our story, arched portrait | in use |
| EDIT-02 | `images/editorial/model-lavender-pendant{,-640}.webp` | pasted: model in a lavender dress with the pear pendant | 895×1120 | Aube collection tile, Look 01 | in use |
| EDIT-03 | `images/editorial/model-plum-drops{,-640}.webp` | pasted: model in plum velvet with pear drops | 895×1120 | Nuit band, Look 03 | in use |
| EDIT-04 | `images/editorial/flatlay-marble{,-640}.webp` | pasted: parure flat lay on marble and silk | 864×1152 | Look 04 (and source of PROD-04) | in use |
| CRAFT-01 | `images/editorial/atelier-setting{,-640}.webp` | pasted: macro of a setter closing a claw | 1344×756 | Craftsmanship, overlapping still | in use |
| BRAND-01 | `images/brand/packaging-01{,-640}.webp` | attachment: closed ivory box, lavender satin bow | 1024×1024 | Presentation (box, ribbon), product page band | in use |
| BRAND-02 | `images/brand/packaging-02{,-640}.webp` | attachment: open box, lavender suede, pendant | 1024×1024 | Presentation (reveal), pendant gallery, Journal card | in use |
| BRAND-03 | `images/brand/brand-stationery-01{,-640}.webp` | attachment: cards, envelopes, wax seal | 1024×1024 | Presentation (correspondence) | in use |
| BRAND-04 | `images/brand/journal-01{,-640}.webp` | attachment: open book with the Maison wordmark | 895×1120 | The Éclat Journal, intro | in use |
| BRAND-05 | `images/brand/boutique-01{,-640}.webp` | attachment: ivory salon interior | 1344×756 | The salon | in use |

Fonts are self-hosted via `@fontsource-variable` (see licences). No 3D models, audio or textures are used; the folders `public/assets/{models,audio,images/textures}` exist and are empty.

## Fallback behaviour (nothing breaks if a file is missing or slow)
- `<Photo>`: reserved box (width/height) and a fade-in; the tone of the surrounding `Stage` shows until decode.
- `<AmbientVideo>`: poster frame first; the video fades in on its first rendered frame, plays only while on screen, and has a visible pause control. Switches to a still for reduced motion, Save-Data, autoplay refusal or a playback error; the hero also uses a still below 768px.
- `<ScrollVideo>`: the file is requested only as the section approaches; the poster covers the frame until the first frame decodes; seeks run on the GSAP ticker and are skipped while one is in flight. Below 1024px, with reduced motion, or on error, the section is not pinned and shows `diamond-reveal-end.webp` with every note visible.

## Still needed (exact filenames)

None of these block the site; each has a working fallback today. Ordered by visual impact.

| Priority | File to add (under `public/assets/`) | Spec | Section | Why |
|---|---|---|---|---|
| 1 | `videos/hero/silk-parure-1080.mp4` + `.webm` + `-poster.webp` | 1920×1080 (or 2560×1440), 8–12s seamless loop, ≤ 4 MB, no audio | Hero | The 720p film is shown full-bleed; on 1440px+ and retina screens it is visibly soft. Point `FILMS.hero` at the new files. |
| 2 | `videos/scroll/diamond-reveal.mp4` (1080p replacement, same name) | 1920×1080, 8–12s, keyframe every 1–4 frames, ≤ 6 MB, no audio | Diamond | Same film at higher resolution; drop the master into `assets-src/videos/solitaire-macro.mp4` and re-run the pipeline. |
| 3 | `images/products/pear-pendant.webp` (solo master, replaces the crop) | ≥ 1600×1600, same ivory studio sweep as PROD-02/05/06/07 | Products | The only piece without its own studio shot; the 540px crop is the lowest resolution on the site. |
| 4 | Lossless masters at 2000×2000 for PROD-02, 05, 06, 07 | PNG, ivory sweep, same light | Products | Sharper featured/retina rendering, and enables AVIF. |
| 5 | `images/editorial/craft-drawing.webp`, `craft-wax.webp`, `craft-polish.webp` | 1600×2000 (4:5), warm low light like CRAFT-01 | Craftsmanship | Stages I, II and IV are text-only; stills would let each stage carry an image. |
| 6 | `videos/hero/silk-parure-portrait.mp4` | 1080×1920, 8–12s loop, ≤ 3 MB | Hero (phones) | Optional: phones get the art-directed still on purpose (data and battery). |
| 7 | `og-image.jpg` (directly in `public/`) | 1200×630, JPEG ≤ 200 kB | Social sharing | There is no Open Graph image yet. |

Not needed: 3D models (the scrubbed film tells the diamond story without Three.js), audio (all films are silent ambient loops), textures (surfaces are photographic).
