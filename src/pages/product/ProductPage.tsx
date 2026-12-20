import { ArrowRight, Check, Heart, Plus } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { MetalSwatches } from '@/components/navigation/MetalSwatches'
import { Button, Container } from '@/components'
import { PHOTOS } from '@/data/assets'
import { getCollection } from '@/data/collections'
import { CARE, ORDERING, PRESENTATION } from '@/data/content'
import { CATEGORY_LABEL, formatPrice, getProduct, METAL_LABEL, PRODUCTS } from '@/data/products'
import type { MetalTone, Product } from '@/data/types'
import { viewsFor } from '@/data/views'
import { useScrollScene } from '@/hooks/useScrollScene'
import { cn } from '@/lib/cn'
import { ProductCard } from '@/sections/products/ProductCard'
import { useStore } from '@/state/context'
import { Gallery } from './Gallery'

/** Up to four other pieces: same collection first, then same category, then the rest. */
function relatedTo(p: Product) {
  const others = PRODUCTS.filter((o) => o.id !== p.id)
  const rank = (o: Product) => (o.collectionId === p.collectionId ? 0 : o.category === p.category ? 1 : 2)
  return [...others].sort((a, b) => rank(a) - rank(b)).slice(0, 4)
}

function Disclosure({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group/d border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
        <span className="eyebrow">{title}</span>
        <Plus aria-hidden="true" className="size-4 transition-transform duration-(--duration-base) ease-luxe group-open/d:rotate-45" strokeWidth={1.25} />
      </summary>
      <div className="pb-6 text-caption text-ink-muted">{children}</div>
    </details>
  )
}

function Purchase({ product: p }: { product: Product }) {
  const { addToBag, wishlist, toggleWish, open, openConsult } = useStore()
  const [metal, setMetal] = useState<MetalTone>(p.metals[0] ?? 'yellow')
  const [added, setAdded] = useState(false)
  const saved = wishlist.has(p.id)
  const collection = getCollection(p.collectionId)
  const photographed = p.metals[0] ?? 'yellow'

  useEffect(() => {
    if (!added) return
    const t = window.setTimeout(() => setAdded(false), 2600)
    return () => window.clearTimeout(t)
  }, [added])

  return (
    <div>
      <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-champagne-600">
        <span>
          {collection?.name} · {CATEGORY_LABEL[p.category]}
        </span>
        {p.badge && <span className="rounded-pill border border-champagne-600/40 px-2.5 py-1 text-[0.5625rem]">{p.badge}</span>}
      </p>
      <h1 id="product-title" className="mt-5 font-display text-display-lg font-light">
        {p.name}
      </h1>
      <p className="mt-4 text-lead tabular-nums">{formatPrice(p.price)}</p>
      <p className="mt-6 max-w-md text-ink-muted">{p.description}</p>

      <div className="mt-8 flex items-center justify-between gap-6 border-y border-line py-5">
        <div>
          <p className="eyebrow text-[0.625rem] text-ink-muted">Gold</p>
          <p className="mt-1">18k {METAL_LABEL[metal].toLowerCase()}</p>
        </div>
        {p.metals.length > 1 && <MetalSwatches product={p} value={metal} onChange={setMetal} offset="ring-offset-pearl" />}
      </div>
      {metal !== photographed && <p className="mt-3 text-caption text-ink-muted">Photographed in {METAL_LABEL[photographed].toLowerCase()}.</p>}

      <div className="mt-8 flex items-center gap-3">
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
          <span key={String(saved)} className={cn('inline-flex', saved && 'pop')}>
            <Heart aria-hidden="true" className={cn('size-4', saved && 'fill-plum-900')} strokeWidth={1.25} />
          </span>
        </button>
      </div>
      <div className="mt-4 flex min-h-6 flex-wrap items-center justify-between gap-3 text-caption">
        <button type="button" onClick={() => openConsult(p.id)} className="underline decoration-line underline-offset-4 transition-colors hover:decoration-current">
          Ask about this piece
        </button>
        {added && (
          <button type="button" onClick={() => open('bag')} className="fade-in underline decoration-line underline-offset-4 hover:decoration-current">
            View your bag
          </button>
        )}
      </div>

      <div className="mt-10 border-t border-line">
        <Disclosure title="Details" open>
          <dl className="grid grid-cols-[7rem_1fr] gap-y-3">
            <dt>Stone</dt>
            <dd className="text-ink">{p.stoneLabel}</dd>
            <dt>Photographed in</dt>
            <dd className="text-ink">{p.metalLabel}</dd>
            <dt>Available in</dt>
            <dd className="text-ink">{p.metals.map((m) => METAL_LABEL[m]).join(', ')}</dd>
            <dt>Collection</dt>
            <dd className="text-ink">{collection?.name}</dd>
          </dl>
        </Disclosure>
        <Disclosure title="Jewellery care">
          <ul className="space-y-3">
            {CARE.points.map((c) => (
              <li key={c.title}>
                <span className="text-ink">{c.title}.</span> {c.text}
              </li>
            ))}
          </ul>
        </Disclosure>
        <Disclosure title="Presentation">
          <p>{PRESENTATION.intro}</p>
          <a href="/#presentation" className="mt-3 inline-flex items-center gap-2 text-ink underline decoration-line underline-offset-4 hover:decoration-current">
            See the presentation <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.25} />
          </a>
        </Disclosure>
        <Disclosure title={ORDERING.title}>
          <p>{ORDERING.text}</p>
          <button type="button" onClick={() => openConsult(p.id)} className="mt-3 inline-flex items-center gap-2 text-ink underline decoration-line underline-offset-4 hover:decoration-current">
            Request a consultation <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.25} />
          </button>
        </Disclosure>
      </div>
    </div>
  )
}

/** /piece/:id — the full presentation of one piece. Lazy-loaded. */
export default function ProductPage({ productId }: { productId: string }) {
  const ref = useRef<HTMLElement>(null)
  const p = getProduct(productId)
  useScrollScene(ref)

  useEffect(() => {
    if (!p) return
    const previous = document.title
    document.title = `${p.name} · Maison Éclat`
    // Move focus to the new page, so screen readers start from its heading.
    document.getElementById('main')?.focus({ preventScroll: true })
    return () => {
      document.title = previous
    }
  }, [p])

  if (!p) return null
  const related = relatedTo(p)

  return (
    <main ref={ref} id="main" tabIndex={-1} className="bg-pearl pt-header outline-none">
      <article aria-labelledby="product-title">
        <Container width="wide" className="pt-6 pb-section-sm lg:pt-10">
          <nav aria-label="Breadcrumb">
            <ol className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.625rem] text-ink-muted">
              <li>
                <a href="/" className="transition-colors hover:text-ink">
                  Maison Éclat
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/#pieces" className="transition-colors hover:text-ink">
                  The pieces
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {p.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-y-12 lg:mt-10 lg:grid-cols-12 lg:gap-x-8">
            <Gallery key={p.id} views={viewsFor(p.id)} name={p.name} className="lg:col-span-7" />
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-[calc(var(--spacing-header)+2rem)]">
                <Purchase key={p.id} product={p} />
              </div>
            </div>
          </div>
        </Container>
      </article>

      {/* The presentation, in brief */}
      <section aria-labelledby="pdp-presentation" className="bg-ivory py-section-sm">
        <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
          <figure data-mask="up" className="md:col-span-5">
            <Stage tone="ivory" className="aspect-square">
              <Photo photo={PHOTOS.packagingClosed} focus="50% 50%" sizes="(min-width: 768px) 40vw, 100vw" />
            </Stage>
          </figure>
          <div data-rise className="md:col-span-5 md:col-start-7">
            <p className="eyebrow text-champagne-600">{PRESENTATION.eyebrow}</p>
            <h2 id="pdp-presentation" className="mt-5 font-display text-display-md font-light">
              {PRESENTATION.title[0]} <em className="font-normal italic text-plum-700">{PRESENTATION.title[1]}</em>
            </h2>
            <p className="mt-6 max-w-md text-ink-muted">{PRESENTATION.chapters[0]?.text} {PRESENTATION.chapters[1]?.text}</p>
            <Button variant="link" href="/#presentation" className="mt-8" icon={<ArrowRight className="size-3.5" strokeWidth={1.25} />}>
              See the presentation
            </Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="pdp-related" className="bg-pearl py-section-sm">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 id="pdp-related" className="font-display text-display-sm font-light">
              You may also <em className="font-normal italic">consider</em>
            </h2>
            <Button variant="link" href="/#pieces" icon={<ArrowRight className="size-3.5" strokeWidth={1.25} />} className="hidden sm:inline-flex">
              All eight pieces
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}
