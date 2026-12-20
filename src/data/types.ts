/** Content models. All copy and product data lives in src/data, never inline in sections. */
import type { PhotoKey } from './assets'

export type Category = 'rings' | 'necklaces' | 'earrings' | 'bracelets'
export type MetalTone = 'yellow' | 'rose' | 'white'
export type StageTone = 'pearl' | 'ivory' | 'ivory-deep' | 'lavender' | 'lavender-deep' | 'champagne' | 'plum'

export type Collection = {
  id: string
  index: string
  name: string
  tagline: string
  description: string
  pieces: number
  tone: StageTone
  /** Key into PHOTOS (src/data/assets.ts). */
  image: PhotoKey
  /** object-position focal point for this crop. */
  focus?: string
}

export type Product = {
  id: string
  name: string
  collectionId: Collection['id']
  category: Category
  /** Display-only; there is no checkout. */
  price: number
  description: string
  metalLabel: string
  stoneLabel: string
  /** First entry is the metal photographed. */
  metals: MetalTone[]
  image: PhotoKey
  focus?: string
  badge?: 'New' | 'Signature' | 'Limited'
  featured?: boolean
}

export type SectionMeta = {
  id: string
  index: string
  label: string
  tone: 'pearl' | 'ivory' | 'lavender' | 'plum'
}

export type NavItem = { label: string; href: `#${string}` }
