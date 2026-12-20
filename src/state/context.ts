import { createContext, useContext } from 'react'
import type { MetalTone, Product } from '@/data/types'

export type Overlay = 'menu' | 'search' | 'bag' | 'wishlist' | 'consult' | 'quickview' | null
export type BagLine = { key: string; product: Product; metal: MetalTone; qty: number }

export type Store = {
  overlay: Overlay
  open: (o: Exclude<Overlay, null | 'quickview' | 'consult'>) => void
  close: () => void
  /** Product shown in the quick-view dialog (kept after close so the exit transition has content). */
  quickViewId: string | null
  openQuickView: (productId: string) => void
  /** Consultation form; `productId` pre-fills the piece being asked about. */
  consultProductId: string | null
  openConsult: (productId?: string) => void
  bag: BagLine[]
  bagCount: number
  bagTotal: number
  addToBag: (productId: string, metal?: MetalTone) => void
  setQty: (key: string, qty: number) => void
  removeFromBag: (key: string) => void
  /** Saved product ids, most recent first. Persisted in localStorage. */
  wishlist: ReadonlySet<string>
  wishCount: number
  toggleWish: (productId: string) => void
  /** Short confirmation shown in the polite live region. */
  notice: { id: number; text: string; kind: 'bag' | 'wish' } | null
}

export const StoreContext = createContext<Store | null>(null)

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
