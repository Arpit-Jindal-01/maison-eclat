import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { getProduct, METAL_LABEL } from '@/data/products'
import type { MetalTone } from '@/data/types'
import { StoreContext, type Overlay, type Store } from './context'
import { KEYS, loadBag, loadWishlist, MAX_QTY, parseBag, parseWishlist, write, type Line } from './persist'

const keyOf = (l: Line) => `${l.id}:${l.metal}`

/**
 * Front-end shop state: overlays, quick view, consultation, bag, wishlist and
 * the confirmation notice. The bag and wishlist are kept in this browser's
 * localStorage (and follow changes made in another tab); nothing is sent to a
 * server, because there is no commerce backend.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [quickViewId, setQuickViewId] = useState<string | null>(null)
  const [consultProductId, setConsultProductId] = useState<string | null>(null)
  const [lines, setLines] = useState<Line[]>(loadBag)
  /** Newest first. */
  const [wishIds, setWishIds] = useState<string[]>(loadWishlist)
  const [notice, setNotice] = useState<Store['notice']>(null)

  // Persist on change. Skip the first run: the state was just read from storage.
  const hydrated = useRef(false)
  useEffect(() => {
    if (!hydrated.current) return
    write(KEYS.bag, lines)
  }, [lines])
  useEffect(() => {
    if (!hydrated.current) return
    write(KEYS.wishlist, wishIds)
  }, [wishIds])
  useEffect(() => {
    hydrated.current = true
  }, [])

  // Another tab changed the bag or wishlist: follow it.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.storageArea !== localStorage || !e.newValue) return
      try {
        if (e.key === KEYS.bag) setLines(parseBag(JSON.parse(e.newValue)))
        if (e.key === KEYS.wishlist) setWishIds(parseWishlist(JSON.parse(e.newValue)))
      } catch {
        // Ignore malformed values.
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const say = useCallback((text: string, kind: 'bag' | 'wish') => setNotice({ id: Date.now(), text, kind }), [])
  useEffect(() => {
    if (!notice) return
    const t = window.setTimeout(() => setNotice(null), 3200)
    return () => window.clearTimeout(t)
  }, [notice])

  const open = useCallback((o: Exclude<Overlay, null | 'quickview' | 'consult'>) => setOverlay(o), [])
  const close = useCallback(() => setOverlay(null), [])
  const openQuickView = useCallback((id: string) => {
    setQuickViewId(id)
    setOverlay('quickview')
  }, [])
  const openConsult = useCallback((productId?: string) => {
    setConsultProductId(productId && getProduct(productId) ? productId : null)
    setOverlay('consult')
  }, [])

  const addToBag = useCallback(
    (id: string, metal?: MetalTone) => {
      const product = getProduct(id)
      if (!product) return
      const m = metal && product.metals.includes(metal) ? metal : (product.metals[0] ?? 'yellow')
      setLines((prev) => {
        const hit = prev.find((l) => l.id === id && l.metal === m)
        return hit ? prev.map((l) => (l === hit ? { ...l, qty: Math.min(l.qty + 1, MAX_QTY) } : l)) : [...prev, { id, metal: m, qty: 1 }]
      })
      say(`${product.name}, ${METAL_LABEL[m].toLowerCase()}, added to your bag`, 'bag')
    },
    [say],
  )

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => keyOf(l) !== key) : prev.map((l) => (keyOf(l) === key ? { ...l, qty: Math.min(qty, MAX_QTY) } : l))))
  }, [])
  const removeFromBag = useCallback((key: string) => setLines((prev) => prev.filter((l) => keyOf(l) !== key)), [])

  const toggleWish = useCallback(
    (id: string) => {
      const name = getProduct(id)?.name ?? 'Piece'
      const had = wishIds.includes(id)
      setWishIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]))
      say(had ? `${name} removed from your wishlist` : `${name} saved to your wishlist`, 'wish')
    },
    [wishIds, say],
  )

  const value = useMemo<Store>(() => {
    const bag = lines.flatMap((l) => {
      const product = getProduct(l.id)
      return product ? [{ key: keyOf(l), product, metal: l.metal, qty: l.qty }] : []
    })
    return {
      overlay,
      open,
      close,
      quickViewId,
      openQuickView,
      consultProductId,
      openConsult,
      bag,
      bagCount: bag.reduce((n, l) => n + l.qty, 0),
      // Prices are whole euros in the catalogue, so integer arithmetic is exact.
      bagTotal: bag.reduce((n, l) => n + l.qty * l.product.price, 0),
      addToBag,
      setQty,
      removeFromBag,
      wishlist: new Set(wishIds),
      wishCount: wishIds.length,
      toggleWish,
      notice,
    }
  }, [overlay, open, close, quickViewId, openQuickView, consultProductId, openConsult, lines, addToBag, setQty, removeFromBag, wishIds, toggleWish, notice])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
