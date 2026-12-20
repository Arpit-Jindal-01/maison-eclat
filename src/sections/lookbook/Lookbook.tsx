import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { EASE, gsap } from '@/animations'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { PHOTOS } from '@/data/assets'
import { Container, DisplayHeading, Eyebrow, Section } from '@/components'
import { LOOKS } from '@/data/content'
import { getProduct } from '@/data/products'
import { getSection } from '@/data/site'
import { useScrollScene } from '@/hooks/useScrollScene'

/** Different drift per frame so the columns move like pages at different depths. */
const DRIFT = [8, 20, 12, 4, 16, 10]

/**
 * Editorial lookbook: macro crops in varied ratios flowing through columns,
 * captions set like a magazine margin.
 */
export function Lookbook() {
  const meta = getSection('lookbook')
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ q, isDesktop }) => {
    if (!isDesktop) return
    // Each photograph slides slightly inside its frame as the page turns.
    q('[data-drift]').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -5, scale: 1.12 },
        { yPercent: 5, scale: 1.12, ease: EASE.linear, scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    })
  })

  return (
    <Section ref={ref} id="lookbook" tone="pearl">
      <Container>
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div data-rise className="lg:col-span-7">
            <Eyebrow index={meta.index} tone="gold">
              {meta.label} · Autumn 2027
            </Eyebrow>
            <DisplayHeading id="lookbook-title" size="2xl" className="mt-8">
              Worn, <em>not kept</em>
            </DisplayHeading>
          </div>
          <p data-rise className="text-ink-muted lg:col-span-4 lg:col-start-9">
            Jewellery is meant to live on the body, through ordinary days and extraordinary nights. Six moments, on the skin and on the table.
          </p>
        </header>

        <div className="mt-16 columns-2 gap-4 sm:gap-6 lg:mt-24 lg:columns-3 lg:gap-8">
          {LOOKS.map((look, i) => {
            const product = getProduct(look.productId)
            return (
              <figure key={look.id} data-parallax={DRIFT[i % DRIFT.length]} className="group mb-10 break-inside-avoid lg:mb-16">
                <a href="#pieces" className="block" aria-label={`${look.title}: ${look.caption}. Shop ${product?.name ?? 'the look'}`}>
                  <Stage tone={look.tone} ratio={look.ratio} lit={false}>
                    <Photo data-drift photo={PHOTOS[look.image]} focus={look.focus} sizes="(min-width: 1024px) 30vw, 50vw" className="group-hover:scale-[1.05]" />
                  </Stage>
                  <figcaption data-rise className="mt-4 grid gap-1 sm:grid-cols-[4.5rem_1fr]">
                    <span className="eyebrow text-[0.625rem] text-champagne-600">{look.title}</span>
                    <span>
                      <span className="block font-display text-lg leading-snug sm:text-xl">{look.caption}</span>
                      <span className="eyebrow mt-2 inline-flex items-center gap-2 text-[0.625rem] text-ink-muted transition-colors group-hover:text-ink">
                        Shop the look
                        <ArrowRight aria-hidden="true" className="size-3 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
                      </span>
                    </span>
                  </figcaption>
                </a>
              </figure>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
