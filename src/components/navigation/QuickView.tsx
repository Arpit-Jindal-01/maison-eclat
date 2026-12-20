import { ArrowRight, Check, Heart, Plus, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useState } from 'react'
import { productPath } from '@/app/routes'
import { PHOTOS, type PhotoKey } from '@/data/assets'
import { getCollection } from '@/data/collections'
import { LOOKS } from '@/data/content'
import { CATEGORY_LABEL, formatPrice, getProduct, METAL_LABEL } from '@/data/products'
import type { MetalTone, Product } from '@/data/types'
import { cn } from '@/lib/cn'
import { useStore } from '@/state/context'
import { Stage } from '../art'
import { Photo } from '../media/Photo'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'
import { MetalSwatches } from './MetalSwatches'

type View = { image: PhotoKey; focus?: string; label: string }

/** The product shot, then any lookbook photograph in which the piece is worn or styled. */
function viewsFor(p: Product): View[] {
  const worn = LOOKS.filter((l) => l.productId === p.id && l.image !== p.image).map((l) => ({ image: l.image, focus: l.focus, label: l.caption }))
  return [{ image: p.image, focus: p.focus, label: `${p.name}, product view` }, ...worn]
}

function Body({ product: p }: { product: Product }) {
  const { addToBag, wishlist, toggleWish, open, close } = useStore()
  const [metal, setMetal] = useState<MetalTone>(p.metals[0] ?? 'yellow')
  const [view, setView] = useState(0)
  const [added, setAdded] = useState(false)
  const views = viewsFor(p)
  const current = views[view] ?? views[0]
  const saved = wishlist.has(p.id)
  const collection = getCollection(p.collectionId)

  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => setAdded(false), 2400)
    return () => window.clearTimeout(t)
  }, [added])

  return (
    <div className="grid min-h-full md:h-full md:grid-cols-[1.1fr_1fr]">
      {/* Gallery */}
      <div className="relative flex flex-col bg-lavender-50 md:min-h-0">
        <Stage tone="lavender" className="aspect-square md:aspect-auto md:flex-1">
          <AnimatePresence initial={false}>
            {current && (
              <m.div
                key={current.image}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Photo photo={PHOTOS[current.image]} alt={current.label} focus={current.focus} sizes="(min-width: 768px) 36rem, 100vw" priority />
              </m.div>
            )}
          </AnimatePresence>
        </Stage>
        {views.length > 1 && (
          <div role="group" aria-label="Views" className="absolute bottom-4 left-4 flex gap-2">
            {views.map((v, i) => (
              <button
                key={v.image}
                type="button"
                aria-pressed={i === view}
                aria-label={`View ${i + 1} of ${views.length}: ${v.label}`}
                onClick={() => setView(i)}
                className={cn('relative size-14 overflow-hidden rounded-sm ring-1 ring-offset-2 ring-offset-lavender-50 transition-shadow', i === view ? 'ring-plum-900' : 'ring-pearl/0 hover:ring-plum-900/30')}
              >
                <Photo photo={PHOTOS[v.image]} alt="" focus={v.focus} sizes="3.5rem" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col px-6 pt-8 pb-8 sm:px-10 md:overflow-y-auto md:pt-14">
        <p className="eyebrow text-[0.625rem] text-champagne-600">
          {collection?.name} · {CATEGORY_LABEL[p.category]}
        </p>
        <h2 id="quickview-title" className="mt-4 font-display text-display-md font-light">
          {p.name}
        </h2>
        <p className="mt-3 text-lead tabular-nums">{formatPrice(p.price)}</p>
        <p className="mt-6 max-w-md text-ink-muted">{p.description}</p>

        <dl className="mt-8 grid grid-cols-[6rem_1fr] gap-y-3 border-t border-line pt-6 text-caption">
          <dt className="eyebrow text-[0.625rem] text-ink-muted">Stone</dt>
          <dd>{p.stoneLabel}</dd>
          <dt className="eyebrow text-[0.625rem] text-ink-muted">Metal</dt>
          <dd className="flex items-center justify-between gap-4">
            <span>18k {METAL_LABEL[metal].toLowerCase()}</span>
            {p.metals.length > 1 && <MetalSwatches product={p} value={metal} onChange={setMetal} offset="ring-offset-pearl" />}
          </dd>
        </dl>
        <a href={productPath(p.id)} onClick={close} className="mt-6 inline-flex items-center gap-2 self-start text-caption underline decoration-line underline-offset-4 hover:decoration-current">
          View full details <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.25} />
        </a>
        {metal !== p.metals[0] && <p className="mt-4 text-caption text-ink-muted">Photographed in {METAL_LABEL[p.metals[0] ?? 'yellow'].toLowerCase()}.</p>}

        <div className="mt-auto flex items-center gap-3 pt-10">
          <Button
            className="flex-1"
            onClick={() => {
              addToBag(p.id, metal)
              setAdded(true)
            }}
            icon={added ? <Check className="size-4" strokeWidth={1.5} /> : <Plus className="size-4" strokeWidth={1.5} />}
          >
            {added ? 'Added to bag' : 'Add to bag'}
          </Button>
          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
            onClick={() => toggleWish(p.id)}
            className="grid size-13 shrink-0 place-items-center rounded-pill border border-plum-900/25 transition-colors hover:border-plum-900"
          >
            <m.span key={String(saved)} initial={{ scale: saved ? 0.5 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
              <Heart aria-hidden="true" className={cn('size-4', saved && 'fill-plum-900')} strokeWidth={1.25} />
            </m.span>
          </button>
        </div>
        {added && (
          <button type="button" onClick={() => open('bag')} className="mt-4 self-center text-caption underline decoration-line underline-offset-4 hover:decoration-current">
            View your bag
          </button>
        )}
      </div>
    </div>
  )
}

/** Centred product dialog (full screen on phones). Opened from cards, search and the bag. */
export function QuickView() {
  const { overlay, close, quickViewId } = useStore()
  const product = quickViewId ? getProduct(quickViewId) : undefined
  return (
    <Sheet open={overlay === 'quickview'} onClose={close} label={product ? `${product.name}, quick view` : 'Quick view'} side="center" className="bg-pearl text-ink shadow-lift">
      <button type="button" onClick={close} aria-label="Close quick view" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-pill bg-pearl/80 backdrop-blur-sm transition-colors hover:bg-lavender-100">
        <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
      </button>
      {product && <Body key={product.id} product={product} />}
    </Sheet>
  )
}
