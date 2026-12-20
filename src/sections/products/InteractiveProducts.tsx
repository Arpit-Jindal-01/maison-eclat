import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '@/animations'
import { Button, Container, DisplayHeading, Eyebrow, Section } from '@/components'
import { CATEGORY_LABEL, PRODUCTS } from '@/data/products'
import { getSection } from '@/data/site'
import type { Category } from '@/data/types'
import { useScrollScene } from '@/hooks/useScrollScene'
import { cn } from '@/lib/cn'
import { useStore } from '@/state/context'
import { ProductCard } from './ProductCard'

/**
 * Eight pieces in an editorial grid. On desktop two featured pieces occupy
 * 2×2 cells on opposite sides, with an atelier note filling the final gap.
 */
export function InteractiveProducts() {
  const meta = getSection('pieces')
  const counts = PRODUCTS.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {})
  const featured = PRODUCTS.filter((p) => p.featured)
  const rest = PRODUCTS.filter((p) => !p.featured)
  const [f1, f2] = featured
  const ref = useRef<HTMLElement>(null)
  const { openConsult } = useStore()
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const shown = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)
  useScrollScene(ref)
  // The grid height changes with the filter: re-measure every trigger below it.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 450)
    return () => window.clearTimeout(id)
  }, [filter])

  return (
    <Section ref={ref} id="pieces" tone="lavender">
      <Container>
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div data-rise className="lg:col-span-6">
            <Eyebrow index={meta.index} tone="gold">
              {meta.label}
            </Eyebrow>
            <DisplayHeading id="pieces-title" size="xl" className="mt-8">
              Objects <em>of devotion</em>
            </DisplayHeading>
          </div>
          <div data-rise role="group" aria-label="Filter by category" className="-ml-3 flex flex-wrap gap-1 lg:col-span-6 lg:col-start-7 lg:justify-end">
            {(['all', ...(Object.keys(CATEGORY_LABEL) as Category[])] as const).map((c) => {
              const active = filter === c
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(c)}
                  className={cn('eyebrow relative rounded-pill px-3 py-2.5 transition-colors duration-(--duration-fast)', active ? 'text-plum-900' : 'text-ink-muted hover:text-plum-900')}
                >
                  {c === 'all' ? 'All' : c}{' '}
                  <span className="text-champagne-600 tabular-nums">{String(c === 'all' ? PRODUCTS.length : (counts[c] ?? 0)).padStart(2, '0')}</span>
                  <span aria-hidden="true" className={cn('absolute inset-x-3 bottom-1 h-px origin-left bg-plum-900 transition-[scale] duration-(--duration-base) ease-luxe', active ? 'scale-x-100' : 'scale-x-0')} />
                </button>
              )
            })}
          </div>
        </header>

        {filter === 'all' ? (
        <div key="all" className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-20 lg:grid-flow-dense lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
          {f1 && <ProductCard product={f1} featured className="col-span-2 lg:row-span-2" />}
          {rest.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {rest.slice(4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {f2 && <ProductCard product={f2} featured className="col-span-2 lg:col-start-3 lg:row-span-2" />}

          {/* Atelier note fills the last two cells on desktop */}
          <aside data-rise className="col-span-2 flex flex-col justify-between gap-10 bg-plum-950 p-8 text-pearl sm:p-12 lg:row-start-4">
            <p className="eyebrow text-champagne-400">Personal consultation</p>
            <p className="font-display text-display-sm font-light">
              A question about a stone, a size or a gold? <em className="italic">Ask the Maison</em>, and someone will reply in person.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Button variant="inverse" onClick={() => openConsult()} icon={<ArrowUpRight className="size-4" strokeWidth={1.25} />}>
                Request a consultation
              </Button>
            </div>
          </aside>
        </div>
        ) : (
          <ul key={filter} className="fade-rise mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-20 lg:grid-cols-3 lg:gap-x-8">
            {shown.map((p) => (
              <li key={p.id} className="flex">
                <ProductCard product={p} className="flex-1" />
              </li>
            ))}
            <li className="col-span-2 flex flex-col justify-between gap-8 bg-plum-950 p-8 text-pearl sm:p-10 lg:col-span-1">
              <p className="eyebrow text-champagne-400">
                {String(shown.length).padStart(2, '0')} {filter}
              </p>
              <p className="font-display text-display-sm font-light">
                Each piece lists the golds it can be made in. <em className="italic">Open one</em> to see it in detail.
              </p>
              <Button variant="inverse" onClick={() => setFilter('all')} className="self-start">
                Show all eight pieces
              </Button>
            </li>
          </ul>
        )}
      </Container>
    </Section>
  )
}
