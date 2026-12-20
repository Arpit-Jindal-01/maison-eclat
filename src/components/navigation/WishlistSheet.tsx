import { Heart, Plus, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { productPath } from '@/app/routes'
import { PHOTOS } from '@/data/assets'
import { CATEGORY_LABEL, formatPrice, getProduct } from '@/data/products'
import { useStore } from '@/state/context'
import { Stage } from '../art'
import { Photo } from '../media/Photo'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'

/** Right-hand wishlist drawer. Saved pieces live in this browser (localStorage). */
export function WishlistSheet() {
  const { overlay, close, wishlist, wishCount, toggleWish, addToBag, open } = useStore()
  const items = [...wishlist].map(getProduct).filter((p) => p !== undefined)

  return (
    <Sheet open={overlay === 'wishlist'} onClose={close} label="Wishlist" side="right" className="bg-pearl text-ink">
      <div className="flex min-h-full flex-col px-6 sm:px-10">
        <div className="flex h-header items-center justify-between border-b border-line">
          <p className="eyebrow">
            Your wishlist <span className="text-ink-muted tabular-nums">({wishCount})</span>
          </p>
          <button type="button" onClick={close} aria-label="Close wishlist" className="-mr-2 grid size-11 place-items-center rounded-pill transition-colors hover:bg-lavender-100">
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center py-16 text-center">
            <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-pill border border-champagne-400/50">
              <Heart className="size-5 text-champagne-600" strokeWidth={1} />
            </span>
            <p className="mt-8 font-display text-display-sm font-light">
              Nothing saved <em>yet</em>.
            </p>
            <p className="mx-auto mt-4 max-w-xs text-ink-muted">Tap the heart on any piece to keep it here. Your wishlist stays in this browser.</p>
            <Button variant="outline" href="/#pieces" onClick={close} className="mx-auto mt-10">
              Discover the pieces
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1">
              <AnimatePresence initial={false}>
                {items.map((p) => (
                  <m.li
                    key={p.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 24, transition: { duration: 0.24 } }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-5 border-b border-line py-6"
                  >
                    <a href={productPath(p.id)} onClick={close} className="group block w-24 shrink-0" tabIndex={-1} aria-hidden="true">
                      <Stage ratio="4/5">
                        <Photo photo={PHOTOS[p.image]} alt="" focus={p.focus} sizes="6rem" className="group-hover:scale-105" />
                      </Stage>
                    </a>
                    <div className="flex flex-1 flex-col">
                      <p className="eyebrow text-[0.625rem] text-ink-muted">{CATEGORY_LABEL[p.category]}</p>
                      <a href={productPath(p.id)} onClick={close} className="mt-1 font-display text-xl leading-tight hover:italic">
                        {p.name}
                      </a>
                      <p className="text-caption text-ink-muted tabular-nums">{formatPrice(p.price)}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-3">
                        <button
                          type="button"
                          onClick={() => addToBag(p.id)}
                          className="eyebrow flex items-center gap-2 text-[0.625rem] text-plum-700 hover:text-plum-900"
                        >
                          <Plus aria-hidden="true" className="size-3" strokeWidth={1.5} /> Add to bag<span className="sr-only">: {p.name}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWish(p.id)}
                          className="text-caption text-ink-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-current"
                        >
                          Remove<span className="sr-only"> {p.name}</span>
                        </button>
                      </div>
                    </div>
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="sticky bottom-0 -mx-6 border-t border-line bg-pearl px-6 py-6 sm:-mx-10 sm:px-10">
              <Button variant="outline" className="w-full" onClick={() => open('bag')}>
                View your bag
              </Button>
              <p className="mt-3 text-center text-caption text-ink-muted">Saved in this browser only.</p>
            </div>
          </>
        )}
      </div>
    </Sheet>
  )
}
