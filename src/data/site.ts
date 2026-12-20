import type { NavItem, SectionMeta } from './types'

export const BRAND = {
  name: 'Maison Éclat',
  wordmark: 'MAISON ÉCLAT',
  tagline: 'Light, held forever.',
} as const

/** Ordered page sections. Ids are the URL anchors; keep in sync with ANIMATION-STORYBOARD.md. */
export const SECTIONS = [
  { id: 'hero', index: '01', label: 'Haute Joaillerie', tone: 'pearl' },
  { id: 'maison', index: '02', label: 'Our story', tone: 'ivory' },
  { id: 'diamond', index: '03', label: 'The stone', tone: 'plum' },
  { id: 'collections', index: '04', label: 'Collections', tone: 'pearl' },
  { id: 'pieces', index: '05', label: 'The pieces', tone: 'lavender' },
  { id: 'atelier', index: '06', label: 'Craftsmanship', tone: 'ivory' },
  { id: 'campaign', index: '07', label: 'Signature campaign', tone: 'plum' },
  { id: 'lookbook', index: '08', label: 'Lookbook', tone: 'pearl' },
  { id: 'presentation', index: '09', label: 'The presentation', tone: 'lavender' },
  { id: 'journal', index: '10', label: 'The Éclat Journal', tone: 'pearl' },
  { id: 'salon', index: '11', label: 'The salon', tone: 'ivory' },
  { id: 'contact', index: '12', label: 'Correspondence', tone: 'plum' },
] as const satisfies readonly SectionMeta[]

export type SectionId = (typeof SECTIONS)[number]['id']

export function getSection(id: SectionId): SectionMeta {
  const section = SECTIONS.find((s) => s.id === id)
  if (!section) throw new Error(`Unknown section: ${id}`)
  return section
}

/** Primary navigation (desktop splits it around the wordmark). */
export const NAV: NavItem[] = [
  { label: 'Collection', href: '#collections' },
  { label: 'Our story', href: '#maison' },
  { label: 'Craftsmanship', href: '#atelier' },
  { label: 'Journal', href: '#journal' },
]

/** The full-screen menu (below lg) lists every chapter of the house. */
export const MENU: NavItem[] = [
  { label: 'Collections', href: '#collections' },
  { label: 'The pieces', href: '#pieces' },
  { label: 'Our story', href: '#maison' },
  { label: 'Craftsmanship', href: '#atelier' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Presentation', href: '#presentation' },
  { label: 'Journal', href: '#journal' },
]
