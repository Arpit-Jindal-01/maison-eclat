import { Heart, Plus } from 'lucide-react'
import { useState } from 'react'
import { productPath } from '@/app/routes'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { MetalSwatches } from '@/components/navigation/MetalSwatches'
import { PHOTOS } from '@/data/assets'
import { getCollection } from '@/data/collections'
import { CATEGORY_LABEL, formatPrice, METAL_LABEL } from '@/data/products'
import type { MetalTone, Product } from '@/data/types'
import { cn } from '@/lib/cn'
import { useStore } from '@/state/context'

/**
 * Product card. The photograph opens the product page. Hover (fine pointer)
 * eases the camera in, reveals "Add to bag" and italicises the name. On touch devices the add button is always
 * visible. Swatches choose the metal to order; the photograph always shows
 * the metal it was taken in, and the card says so.
 */
export function ProductCard({ product: p, featured = false, className }: { product: Product; featured?: boolean; className?: string }) {
  const { addToBag, wishlist, toggleWish } = useStore()
  const [metal, setMetal] = useState<MetalTone>(p.metals[0] ?? 'yellow')
  const saved = wishlist.has(p.id)
  const collection = getCollection(p.collectionId)

  return (
    <article data-rise className={cn('group flex flex-col', className)}>
      <Stage
        tone="lavender"
        className={cn('aspect-square', featured && 'sm:aspect-[5/4] lg:aspect-auto lg:min-h-[28rem] lg:flex-1')}
      >
        <a
          href={productPath(p.id)}
          data-cursor="View"
          aria-label={`${p.name}, view the piece`}
          className="absolute inset-0 transition-transform duration-(--duration-cinematic) ease-luxe group-hover:scale-[1.06]"
        >
          <Photo
            photo={PHOTOS[p.image]}
            focus={p.focus}
            sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
          />
        </a>

        {p.badge && <span className="eyebrow pointer-events-none absolute top-4 left-4 rounded-pill bg-pearl/80 px-3 py-1.5 text-[0.625rem] text-plum-700 backdrop-blur-sm">{p.badge}</span>}
        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          onClick={() => toggleWish(p.id)}
          className="absolute top-2 right-2 grid size-10 place-items-center rounded-pill bg-pearl/50 text-plum-900 backdrop-blur-sm transition-colors hover:bg-pearl/90"
        >
          <span key={String(saved)} className={cn('inline-flex', saved && 'pop')}>
            <Heart aria-hidden="true" className={cn('size-4', saved && 'fill-plum-900')} strokeWidth={1.25} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => addToBag(p.id, metal)}
          aria-label={`Add ${p.name} in ${METAL_LABEL[metal].toLowerCase()} to bag`}
          className={cn(
            'eyebrow absolute right-3 bottom-3 flex items-center gap-2 rounded-pill bg-pearl/90 px-4 py-3 text-[0.625rem] text-plum-900 backdrop-blur-sm',
            'transition-[translate,opacity,background-color] duration-(--duration-base) ease-luxe hover:bg-plum-900 hover:text-pearl',
            'pointer-fine:translate-y-3 pointer-fine:opacity-0 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:translate-y-0 pointer-fine:focus-visible:opacity-100',
          )}
        >
          <Plus aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          <span aria-hidden="true">
            Add<span className="hidden sm:inline"> to bag</span>
          </span>
        </button>
      </Stage>

      <div className="mt-5 flex flex-col gap-1.5">
        <p className="eyebrow text-[0.625rem] text-ink-muted">
          {CATEGORY_LABEL[p.category]} · {collection?.name}
        </p>
        <h3 className={cn('font-display font-normal leading-tight transition-[font-style] group-hover:italic', featured ? 'text-display-sm' : 'text-[1.375rem] sm:text-[1.5rem]')}>
          {p.name}
        </h3>
        <p className={cn('text-caption text-ink-muted', featured ? 'max-w-md' : 'line-clamp-2')}>{p.description}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="tabular-nums">
            {formatPrice(p.price)}
            <span className={cn('ml-2 text-caption text-ink-muted', !featured && 'hidden xl:inline')}>· {METAL_LABEL[metal]}</span>
          </p>
          {p.metals.length > 1 && <MetalSwatches product={p} value={metal} onChange={setMetal} />}
        </div>
      </div>
    </article>
  )
}
