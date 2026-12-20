import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { EASE, gsap } from '@/animations'
import { Button, Container, Eyebrow, Section } from '@/components'
import { AmbientVideo } from '@/components/media/AmbientVideo'
import { Photo } from '@/components/media/Photo'
import { FILMS, PHOTOS } from '@/data/assets'
import { CAMPAIGN } from '@/data/content'
import { formatPrice, getProduct } from '@/data/products'
import { useScrollScene } from '@/hooks/useScrollScene'

/** The film moment: monumental title, film frame, and the campaign pieces. */
export function SignatureCampaign() {
  const products = CAMPAIGN.productIds.flatMap((id) => getProduct(id) ?? [])
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ q }) => {
    // The title opens from a narrow vertical slit, like a film gate, as it rises into view.
    const slit = q('[data-slit]')[0]
    if (!slit) return
    gsap.fromTo(
      slit,
      { clipPath: 'inset(0% 47% 0% 47%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: EASE.silk, scrollTrigger: { trigger: slit, start: 'top 92%', end: 'top 35%', scrub: 0.6 } },
    )
    gsap.fromTo(slit.firstElementChild, { scale: 1.18 }, { scale: 1, ease: EASE.linear, scrollTrigger: { trigger: slit, start: 'top 92%', end: 'top 35%', scrub: 0.6 } })
  })

  return (
    <Section ref={ref} id="campaign" tone="plum" className="overflow-hidden">
      <Container width="wide">
        <div className="flex flex-col items-center text-center">
          <Eyebrow tone="inverse" index="07">
            {CAMPAIGN.eyebrow}
          </Eyebrow>
          {/* Padded so the italic overhang is never clipped once the gate is fully open. */}
          <div data-slit className="mt-6 px-[6vw]">
          <h2 id="campaign-title" className="font-display text-[clamp(5rem,2rem+17vw,19rem)] leading-[0.85] font-light tracking-[-0.03em] text-champagne-200 italic">
            {CAMPAIGN.title}
          </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-10">
          {/* Film frame */}
          <figure className="lg:col-span-8">
            <div data-mask="up" className="relative isolate aspect-[4/5] overflow-hidden bg-plum-900 sm:aspect-video lg:aspect-[4/3]">
              <div data-media className="absolute inset-0">
                <AmbientVideo film={FILMS.campaign} focus="50% 50%" controlsClassName="right-6 bottom-6 text-pearl sm:right-10 sm:bottom-10" />
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-plum-950/80 to-transparent" />
              <figcaption className="pointer-events-none absolute inset-x-6 bottom-6 pr-16 sm:inset-x-10 sm:bottom-10">
                <span className="eyebrow block text-champagne-200">{CAMPAIGN.film.label}</span>
                <span className="text-caption text-lavender-200">{CAMPAIGN.film.detail}</span>
              </figcaption>
            </div>
          </figure>

          <div className="flex flex-col justify-between gap-12 lg:col-span-4">
            <div>
              <p data-rise className="text-lead text-lavender-200">{CAMPAIGN.intro}</p>
              <figure data-rise className="mt-10 border-l border-champagne-400/50 pl-6">
                <blockquote className="font-display text-display-sm font-light italic">“{CAMPAIGN.quote}”</blockquote>
                <figcaption className="eyebrow mt-4 text-lavender-200">{CAMPAIGN.quoteBy}</figcaption>
              </figure>
            </div>
            <div>
              <p className="eyebrow text-champagne-400">In the campaign</p>
              <ul className="mt-4 divide-y divide-line-inverse border-y border-line-inverse">
                {products.map((p) => (
                  <li data-rise key={p.id}>
                    <a href="#pieces" className="group flex items-center gap-5 py-4">
                      <span className="relative size-20 shrink-0 overflow-hidden bg-plum-800">
                        <Photo photo={PHOTOS[p.image]} alt="" focus={p.focus} sizes="80px" className="group-hover:scale-110" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-xl group-hover:italic">{p.name}</span>
                        <span className="text-caption text-lavender-200">{p.metalLabel}</span>
                      </span>
                      <span className="tabular-nums">{formatPrice(p.price)}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <Button variant="inverse" href={CAMPAIGN.cta.href} className="mt-8" icon={<ArrowRight className="size-4" strokeWidth={1.25} />}>
                {CAMPAIGN.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
