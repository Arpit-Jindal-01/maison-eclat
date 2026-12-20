import { ArrowRight } from 'lucide-react'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { PHOTOS } from '@/data/assets'
import type { Collection } from '@/data/types'
import { cn } from '@/lib/cn'

type Props = { collection: Collection; ratio: string; className?: string; sizes?: string; reveal?: 'up' | 'down' | 'left' | 'right' }

/** Portrait/square collection tile: stage, then numbered caption. */
export function CollectionTile({ collection: c, ratio, className, sizes = '(min-width: 1024px) 40vw, 100vw', reveal = 'up' }: Props) {
  return (
    <article className={cn('group', className)}>
      <a href="#pieces" className="block" aria-label={`Explore ${c.name}, ${c.pieces} pieces`}>
        <Stage tone={c.tone} ratio={ratio} data-mask={reveal}>
          <Photo
            photo={PHOTOS[c.image]}
            alt=""
            focus={c.focus}
            sizes={sizes}
            className="group-hover:scale-[1.04]"
          />
          <span className="eyebrow absolute top-5 left-5 rounded-pill bg-pearl/75 px-3 py-1.5 text-plum-900 backdrop-blur-sm">N° {c.index}</span>
        </Stage>
        <div data-rise className="mt-6 flex items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="eyebrow text-champagne-600">{c.tagline}</p>
            <h3 className="mt-2 font-display text-display-md font-light transition-[font-style] group-hover:italic">{c.name}</h3>
          </div>
          <span className="eyebrow flex shrink-0 items-center gap-2 pb-2 text-ink-muted transition-colors group-hover:text-ink">
            {c.pieces} pieces
            <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-(--duration-base) ease-luxe group-hover:translate-x-1" strokeWidth={1.25} />
          </span>
        </div>
        <p data-rise className="mt-4 max-w-md text-ink-muted">{c.description}</p>
      </a>
    </article>
  )
}
