import { Minus, Plus, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { productPath } from '@/app/routes'
import { PHOTOS } from '@/data/assets'
import { CATEGORY_LABEL, formatPrice, METAL_LABEL, PRODUCTS } from '@/data/products'
import { useStore } from '@/state/context'
import { Stage } from '../art'
import { Photo } from '../media/Photo'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'

const SUGGESTED = PRODUCTS.filter((p) => p.featured)

/** Right-hand bag drawer, persisted in localStorage. No checkout exists: ordering goes through a consultation. */
export function BagSheet() {
  const { overlay, close, bag, bagCount, bagTotal, setQty, removeFromBag, addToBag, openConsult } = useStore()

  return (
    <Sheet open={overlay === 'bag'} onClose={close} label="Shopping bag" side="right" className="bg-pearl text-ink">
      <div className="flex min-h-full flex-col px-6 sm:px-10">
        <div className="flex h-header items-center justify-between border-b border-line">
          <p className="eyebrow">
            Your bag <span className="text-ink-muted tabular-nums">({bagCount})</span>
          </p>
          <button type="button" onClick={close} aria-label="Close bag" className="-mr-2 grid size-11 place-items-center rounded-pill transition-colors hover:bg-lavender-100">
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>

        {bag.length === 0 ? (
          <div className="flex flex-1 flex-col py-12">
            <p className="font-display text-display-sm font-light">
              Your bag is <em>empty</em>.
            </p>
            <p className="mt-4 max-w-xs text-ink-muted">Perhaps begin with one of the signatures. Your bag stays in this browser.</p>
            <p className="eyebrow mt-12 text-ink-muted">The signatures</p>
            <ul className="mt-5 grid grid-cols-2 gap-4">
              {SUGGESTED.map((p) => (
                <li key={p.id}>
                  <a href={productPath(p.id)} onClick={close} className="group block w-full text-left">
                    <Stage ratio="1/1">
                      <Photo photo={PHOTOS[p.image]} alt="" focus={p.focus} sizes="12rem" className="group-hover:scale-105" />
                    </Stage>
                    <span className="mt-3 block font-display text-lg leading-tight">{p.name}</span>
                    <span className="text-caption text-ink-muted tabular-nums">{formatPrice(p.price)}</span>
                  </a>
                  <button type="button" onClick={() => addToBag(p.id)} className="eyebrow mt-3 flex items-center gap-2 text-[0.625rem] text-plum-700 hover:text-plum-900">
                    <Plus aria-hidden="true" className="size-3" strokeWidth={1.5} /> Add<span className="sr-only"> {p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <ul className="flex-1">
              <AnimatePresence initial={false}>
                {bag.map(({ key, product, metal, qty }) => (
                  <m.li
                    key={key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 24, transition: { duration: 0.24 } }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-5 border-b border-line py-6"
                  >
                    <Stage ratio="4/5" className="w-24 shrink-0">
                      <Photo photo={PHOTOS[product.image]} alt="" focus={product.focus} sizes="6rem" />
                    </Stage>
                    <div className="flex flex-1 flex-col">
                      <p className="eyebrow text-[0.625rem] text-ink-muted">{CATEGORY_LABEL[product.category]}</p>
                      <p className="mt-1 font-display text-xl leading-tight">{product.name}</p>
                      <p className="text-caption text-ink-muted">18k {METAL_LABEL[metal].toLowerCase()}</p>
                      <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                        <div className="flex items-center rounded-pill border border-line" role="group" aria-label={`Quantity of ${product.name}`}>
                          <button type="button" onClick={() => setQty(key, qty - 1)} aria-label="One fewer" className="grid size-8 place-items-center rounded-pill hover:bg-lavender-100">
                            <Minus aria-hidden="true" className="size-3" strokeWidth={1.5} />
                          </button>
                          <span className="w-5 text-center text-caption tabular-nums" aria-live="polite">{qty}</span>
                          <button type="button" onClick={() => setQty(key, qty + 1)} disabled={qty >= 9} aria-label="One more" className="grid size-8 place-items-center rounded-pill hover:bg-lavender-100 disabled:opacity-30">
                            <Plus aria-hidden="true" className="size-3" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="tabular-nums">{formatPrice(product.price * qty)}</p>
                      </div>
                      <button type="button" onClick={() => removeFromBag(key)} className="mt-3 self-start text-caption text-ink-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-current">
                        Remove<span className="sr-only"> {product.name}</span>
                      </button>
                    </div>
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="sticky bottom-0 -mx-6 border-t border-line bg-pearl px-6 py-6 sm:-mx-10 sm:px-10">
              <div className="flex items-baseline justify-between">
                <p className="eyebrow">Subtotal</p>
                <p className="font-display text-2xl tabular-nums">{formatPrice(bagTotal)}</p>
              </div>
              <p className="mt-1 text-caption text-ink-muted">Delivery and taxes are not calculated in this preview.</p>
              <Button className="mt-5 w-full" disabled aria-describedby="bag-demo-note">
                Checkout unavailable
              </Button>
              <button type="button" onClick={() => openConsult()} className="mt-3 w-full text-center text-caption underline decoration-line underline-offset-4 hover:decoration-current">
                Request a consultation to order
              </button>
              <p id="bag-demo-note" className="mt-3 text-center text-caption text-ink-muted">
                Online checkout is not available. To order, request a consultation.
              </p>
            </div>
          </>
        )}
      </div>
    </Sheet>
  )
}
