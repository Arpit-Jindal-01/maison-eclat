/**
 * Registry of every shipped image and video. Files live in public/assets and are
 * built from the untouched originals in assets-src/ by scripts/optimise-assets.py.
 * Ids match docs/ASSET-MANIFEST.md. Nothing here points outside this project.
 */

const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const url = (path: string) => `${base}/assets/${path}`

export type Photo = {
  id: string
  /** Full-size WebP (native resolution, never upscaled). */
  src: string
  /** 640w WebP for phones. */
  small: string
  width: number
  height: number
  alt: string
}

export type Film = {
  id: string
  mp4: string
  webm?: string
  poster: string
  width: number
  height: number
  /** Seconds. */
  duration: number
  label: string
}

const photo = (id: string, path: string, width: number, height: number, alt: string): Photo => ({
  id,
  src: url(`images/${path}.webp`),
  small: url(`images/${path}-640.webp`),
  width,
  height,
  alt,
})

export const PHOTOS = {
  // Products: one image per piece (PROD-01…08).
  solitaire: photo('PROD-01', 'products/solitaire', 1254, 1254, 'Lumière Solitaire: a round brilliant diamond on six claws, yellow gold band'),
  studs: photo('PROD-02', 'products/studs', 1024, 1024, 'Lumière Studs: a pair of round brilliant diamonds in four-claw yellow gold settings'),
  pearClusterRing: photo('PROD-03', 'products/pear-cluster-ring', 1122, 1402, 'Aube Cluster Ring: a pear diamond in a starburst of marquise diamonds, rose gold, on a marble plinth'),
  pearPendant: photo('PROD-04', 'products/pear-pendant', 540, 540, 'Aube Pear Pendant: a pear diamond hanging from a line of brilliants on white marble'),
  pearDrops: photo('PROD-05', 'products/pear-drops', 1024, 1024, 'Nuit Pear Drops: round brilliant studs with detachable pear diamond drops, yellow gold'),
  fleurBangle: photo('PROD-06', 'products/fleur-bangle', 1024, 1024, 'Nuit Fleur Bangle: a hinged yellow gold bangle crowned with a flower of brilliant diamonds'),
  tennisBracelet: photo('PROD-07', 'products/tennis-bracelet', 1024, 1024, 'Voile Rivière: a line bracelet of round brilliant diamonds in yellow gold'),
  garlandNecklace: photo('PROD-08', 'products/garland-necklace', 1672, 941, 'Voile Guirlande: a garland necklace of marquise and round diamonds with a pear drop, over lavender silk'),

  // Editorial.
  modelLavender: photo('EDIT-02', 'editorial/model-lavender-pendant', 895, 1120, 'A woman in a lavender silk dress wearing the Aube pear pendant'),
  modelPlum: photo('EDIT-03', 'editorial/model-plum-drops', 895, 1120, 'A woman in plum velvet wearing the Nuit pear drop earrings'),
  flatlay: photo('EDIT-04', 'editorial/flatlay-marble', 864, 1152, 'The Lumière parure laid on white marble and lavender silk: pendant, solitaire, studs and line bracelet'),
  atelierBench: photo('EDIT-01', 'editorial/atelier-bench', 1344, 756, 'A setter’s hands at a worn wooden bench under a lamp, holding a solitaire ring'),
  atelierSetting: photo('CRAFT-01', 'editorial/atelier-setting', 1344, 756, 'Close-up of a setter pushing a claw over a round diamond'),

  // Brand world (owner-supplied 2026-12-20).
  packagingClosed: photo('BRAND-01', 'brand/packaging-01', 1024, 1024, 'An ivory Maison Éclat box tied with a lavender satin bow, resting on cream marble in soft window light'),
  packagingOpen: photo('BRAND-02', 'brand/packaging-02', 1024, 1024, 'The box opened: a lavender suede interior with a gold-edged tray holding a pear diamond pendant, its ribbon set aside'),
  stationery: photo('BRAND-03', 'brand/brand-stationery-01', 1024, 1024, 'Maison Éclat correspondence on marble: a deckle-edged card with a gold border, a small card and an envelope sealed with the Maison emblem'),
  journal: photo('BRAND-04', 'brand/journal-01', 895, 1120, 'An open book on marble: a pear diamond pendant on lavender silk faces the title page of the haute joaillerie collection'),
  boutique: photo('BRAND-05', 'brand/boutique-01', 1344, 756, 'The Maison Éclat salon: ivory panelled walls, softly lit gilded display cases and a marble table with lavender roses'),

  // Hero still (phones, reduced motion, video failure).
  heroStill: photo('HERO-02', 'hero/hero-still', 1122, 1402, 'A rose gold pear cluster ring resting on a marble plinth among lavender silk'),
} as const satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS

const film = (id: string, path: string, label: string, opts: { webm?: boolean; duration?: number; width?: number; height?: number } = {}): Film => ({
  id,
  mp4: url(`videos/${path}.mp4`),
  webm: opts.webm === false ? undefined : url(`videos/${path}.webm`),
  poster: url(`videos/${path}-poster.webp`),
  width: opts.width ?? 1280,
  height: opts.height ?? 720,
  duration: opts.duration ?? 10,
  label,
})

export const FILMS = {
  hero: film('HERO-01', 'hero/maison-reel', 'The Maison’s salon, then a cluster ring, pear pendant, pear drops and line bracelet on marble and lavender silk', { width: 1088, height: 612 }),
  craft: film('CRAFT-02', 'craftsmanship/atelier-setting', 'A setter at the bench closing the claws of a solitaire, from wide to macro'),
  campaign: film('CAMP-01', 'campaign/marble-flatlay', 'The Lumière parure on marble and silk as the light moves'),
  diamond: {
    ...film('DIAM-01', 'scroll/diamond-reveal', 'From the heart of the stone out to the finished solitaire', { webm: false }),
    /** Last frame: the static fallback (reduced motion, phones, errors). */
    end: url('videos/scroll/diamond-reveal-end.webp'),
  },
} as const

export type FilmKey = keyof typeof FILMS
