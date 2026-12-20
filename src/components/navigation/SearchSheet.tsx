import { ArrowRight, Search, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { COLLECTIONS } from '@/data/collections'
import { CATEGORY_LABEL, formatPrice, METAL_LABEL, PRODUCTS } from '@/data/products'
import { useStore } from '@/state/context'
import { Stage } from '../art'
import { Photo } from '../media/Photo'
import { PHOTOS } from '@/data/assets'
import { Sheet } from '../ui/Sheet'

const SUGGESTIONS = ['Solitaire', 'Pear', 'Rose gold', 'Marquise', 'Earrings']

/** Client-side search across the sample catalogue. */
export function SearchSheet() {
  const { overlay, close, openQuickView } = useStore()
  const [query, setQuery] = useState('')
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const isOpen = overlay === 'search'

  // Focus the field once the dialog is shown (React's autoFocus runs before showModal).
  useEffect(() => {
    if (isOpen) requestAnimationFrame(() => inputRef.current?.focus())
  }, [isOpen])
  const q = query.trim().toLowerCase()
  const results = q
    ? PRODUCTS.filter((p) => [p.name, p.category, p.description, p.stoneLabel, p.collectionId, ...p.metals.map((m) => METAL_LABEL[m])].join(' ').toLowerCase().includes(q))
    : PRODUCTS.filter((p) => p.featured)

  return (
    <Sheet open={isOpen} onClose={close} label="Search" side="top" className="bg-pearl text-ink shadow-lift">
      <div className="container-wide py-6 sm:py-10">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-ink-muted">Search the Maison</p>
          <button type="button" onClick={close} aria-label="Close search" className="-mr-2 grid size-11 place-items-center">
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="field-line mt-4 flex items-center gap-4 border-b border-line pb-3">
          <Search aria-hidden="true" className="size-6 shrink-0 text-ink-muted" strokeWidth={1} />
          <label htmlFor={inputId} className="sr-only">
            Search jewellery
          </label>
          <input
            id={inputId}
            type="search"
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rings, pear diamonds, Lumière…"
            className="w-full bg-transparent font-display text-display-sm font-light placeholder:text-ink-muted/60 focus:outline-none"
          />
        </form>

        <div className="mt-5 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="rounded-pill border border-line px-4 py-2 text-caption transition-colors duration-(--duration-fast) hover:border-plum-900"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_16rem]">
          <div>
            <p className="eyebrow text-ink-muted" aria-live="polite">
              {q ? `${results.length} ${results.length === 1 ? 'piece' : 'pieces'}` : 'Most loved'}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {results.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => openQuickView(p.id)} className="group block w-full text-left">
                    <Stage ratio="4/5">
                      <Photo photo={PHOTOS[p.image]} alt="" focus={p.focus} sizes="(min-width: 640px) 12rem, 45vw" className="group-hover:scale-105" />
                    </Stage>
                    <p className="mt-3 font-display text-lg leading-tight">{p.name}</p>
                    <p className="text-caption text-ink-muted">
                      {CATEGORY_LABEL[p.category]} · {formatPrice(p.price)}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
            {q && results.length === 0 && <p className="mt-4 text-ink-muted">Nothing found for “{query}”. Try a stone, metal or collection.</p>}
          </div>
          <div className="hidden lg:block">
            <p className="eyebrow text-ink-muted">Collections</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {COLLECTIONS.map((c) => (
                <li key={c.id}>
                  <a href="#collections" onClick={close} className="group flex items-center justify-between py-3 font-display text-xl">
                    {c.name}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Sheet>
  )
}
