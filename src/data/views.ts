import type { PhotoKey } from './assets'

/**
 * Every photograph that shows a given piece, product shot first. Only images
 * checked to contain the piece are listed, so most pieces have one or two.
 */
export type ProductView = { image: PhotoKey; focus?: string; label: string }

export const PRODUCT_VIEWS: Record<string, ProductView[]> = {
  'lumiere-solitaire': [
    { image: 'solitaire', focus: '50% 45%', label: 'Lumière Solitaire, product view' },
    { image: 'flatlay', label: 'With the Lumière parure on marble' },
  ],
  'nuit-pear-drops': [
    { image: 'pearDrops', label: 'Nuit Pear Drops, product view' },
    { image: 'modelPlum', focus: '50% 35%', label: 'Worn, with plum velvet' },
  ],
  'voile-guirlande': [{ image: 'garlandNecklace', focus: '74% 55%', label: 'Voile Guirlande on lavender silk' }],
  'lumiere-studs': [
    { image: 'studs', label: 'Lumière Studs, product view' },
    { image: 'flatlay', label: 'With the Lumière parure on marble' },
  ],
  'nuit-fleur-bangle': [{ image: 'fleurBangle', label: 'Nuit Fleur Bangle, product view' }],
  'aube-pear-pendant': [
    { image: 'pearPendant', focus: '50% 60%', label: 'Aube Pear Pendant, product view' },
    { image: 'modelLavender', focus: '50% 40%', label: 'Worn, over lavender silk' },
    { image: 'flatlay', label: 'On marble with the Lumière pieces' },
    { image: 'packagingOpen', focus: '50% 55%', label: 'Presented in the Maison box' },
  ],
  'voile-riviere': [
    { image: 'tennisBracelet', label: 'Voile Rivière, product view' },
    { image: 'flatlay', label: 'On marble with the Lumière pieces' },
  ],
  'aube-cluster-ring': [{ image: 'pearClusterRing', focus: '50% 58%', label: 'Aube Cluster Ring on its plinth' }],
}

export const viewsFor = (id: string): ProductView[] => PRODUCT_VIEWS[id] ?? []
