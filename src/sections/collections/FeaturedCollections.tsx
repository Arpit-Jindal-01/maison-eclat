import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { PHOTOS } from '@/data/assets'
import { Button, Container, DisplayHeading, Eyebrow, Section } from '@/components'
import { COLLECTIONS } from '@/data/collections'
import { getSection } from '@/data/site'
import { useScrollScene } from '@/hooks/useScrollScene'
import { CollectionTile } from './CollectionTile'

/**
 * Four houses in an asymmetric editorial grid: a tall signature tile, two
 * stacked tiles, and a wide after-dark band that closes the section.
 */
export function FeaturedCollections() {
  const meta = getSection('collections')
  const [lumiere, aube, voile, nuit] = COLLECTIONS
  const ref = useRef<HTMLElement>(null)
  useScrollScene(ref)
  if (!lumiere || !aube || !voile || !nuit) return null

  return (
    <Section ref={ref} id="collections" tone="pearl">
      <Container>
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div data-rise className="lg:col-span-7">
            <Eyebrow index={meta.index} tone="gold">
              {meta.label}
            </Eyebrow>
            <DisplayHeading id="collections-title" size="xl" className="mt-8">
              Four houses <em>of light</em>
            </DisplayHeading>
          </div>
          <div data-rise className="lg:col-span-4 lg:col-start-9">
            <p className="text-ink-muted">Each collection begins with a single stone and a single idea, then grows slowly, piece by piece, over years.</p>
            <Button variant="link" href="#pieces" className="mt-6" icon={<ArrowRight className="size-3.5" strokeWidth={1.25} />}>
              View all pieces
            </Button>
          </div>
        </header>

        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-24 lg:grid-cols-12">
          <CollectionTile collection={lumiere} ratio="4/5" sizes="(min-width: 1024px) 55vw, 100vw" className="md:col-span-2 lg:col-span-7" />
          <div className="grid gap-16 md:col-span-2 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-y-16 lg:pt-40">
            <CollectionTile collection={aube} ratio="4/3" reveal="left" />
            <CollectionTile collection={voile} ratio="4/3" reveal="up" />
          </div>

          {/* Wide after-dark band */}
          <article className="group md:col-span-2 lg:col-span-12">
            <a href="#pieces" className="block" aria-label={`Explore ${nuit.name}, ${nuit.pieces} pieces`}>
              <Stage tone="plum" data-mask="right" className="grid text-pearl md:grid-cols-2 md:items-center">
                <div data-rise className="order-2 p-8 sm:p-12 md:order-1 lg:p-20">
                  <p className="eyebrow text-champagne-400">N° {nuit.index} · {nuit.tagline}</p>
                  <h3 className="mt-4 font-display text-display-xl font-light transition-[font-style] group-hover:italic">{nuit.name}</h3>
                  <p className="mt-6 max-w-sm text-lavender-200">{nuit.description}</p>
                  <span className="eyebrow mt-10 inline-flex items-center gap-3 border-b border-pearl/30 pb-2">
                    Discover Nuit · {nuit.pieces} pieces
                    <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-(--duration-base) ease-luxe group-hover:translate-x-1" strokeWidth={1.25} />
                  </span>
                </div>
                <div data-media className="relative order-1 aspect-[4/3] overflow-hidden md:order-2 md:aspect-[5/4]">
                  <Photo
                    photo={PHOTOS[nuit.image]}
                    alt=""
                    focus={nuit.focus}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="group-hover:scale-[1.04]"
                  />
                  <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/4 bg-linear-to-r from-plum-900 to-transparent md:block" />
                </div>
              </Stage>
            </a>
          </article>
        </div>
      </Container>
    </Section>
  )
}
