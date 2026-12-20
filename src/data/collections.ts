import type { Collection } from './types'

export const COLLECTIONS: Collection[] = [
  {
    id: 'lumiere',
    index: '01',
    name: 'Lumière',
    tagline: 'Our signature',
    description: 'Brilliant-cut solitaires engineered to return every ray of light, set as lightly as possible so the stone appears to float.',
    pieces: 14,
    tone: 'lavender',
    image: 'solitaire',
    focus: '50% 40%',
  },
  {
    id: 'aube',
    index: '02',
    name: 'Aube',
    tagline: 'The first light',
    description: 'Pear-cut diamonds suspended like morning dew, worn close to the skin.',
    pieces: 9,
    tone: 'ivory',
    image: 'modelLavender',
    focus: '50% 62%',
  },
  {
    id: 'voile',
    index: '03',
    name: 'Voile',
    tagline: 'Veiled in lavender',
    description: 'Garlands and rivières of diamonds that drape like silk and move with the body.',
    pieces: 11,
    tone: 'lavender-deep',
    image: 'garlandNecklace',
    focus: '72% 50%',
  },
  {
    id: 'nuit',
    index: '04',
    name: 'Nuit',
    tagline: 'After dark',
    description: 'Pear drops and flowers of diamonds against velvet: a collection for candlelight, late suppers and the hour after midnight.',
    pieces: 7,
    tone: 'plum',
    image: 'modelPlum',
    focus: '50% 30%',
  },
]

export const getCollection = (id: string) => COLLECTIONS.find((c) => c.id === id)
