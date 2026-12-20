import { getProduct } from '@/data/products'
import type { MetalTone } from '@/data/types'

/**
 * Local persistence for the bag and wishlist (this browser only; nothing is
 * sent anywhere). Everything read back is validated against the catalogue, so
 * a removed product, an unknown metal or a hand-edited value is dropped rather
 * than crashing the page.
 */
export type Line = { id: string; metal: MetalTone; qty: number }

export const KEYS = { bag: 'maison-eclat:bag:v1', wishlist: 'maison-eclat:wishlist:v1' } as const
export const MAX_QTY = 9

function read(key: string): unknown {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or blocked (private mode): the session still works in memory.
  }
}

export function parseBag(value: unknown): Line[] {
  if (!Array.isArray(value)) return []
  const out: Line[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const { id, metal, qty } = item as Record<string, unknown>
    const product = typeof id === 'string' ? getProduct(id) : undefined
    if (!product || !product.metals.includes(metal as MetalTone)) continue
    const n = typeof qty === 'number' && Number.isFinite(qty) ? Math.round(qty) : 0
    if (n < 1) continue
    if (out.some((l) => l.id === id && l.metal === metal)) continue
    out.push({ id: product.id, metal: metal as MetalTone, qty: Math.min(n, MAX_QTY) })
  }
  return out
}

export function parseWishlist(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return [...new Set(value.filter((id): id is string => typeof id === 'string' && !!getProduct(id)))]
}

export const loadBag = () => parseBag(read(KEYS.bag))
export const loadWishlist = () => parseWishlist(read(KEYS.wishlist))
