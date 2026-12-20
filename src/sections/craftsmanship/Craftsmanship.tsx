import { useRef } from 'react'
import { EASE, gsap } from '@/animations'
import { Container, DisplayHeading, Eyebrow, Section } from '@/components'
import { AmbientVideo } from '@/components/media/AmbientVideo'
import { Photo } from '@/components/media/Photo'
import { FILMS, PHOTOS } from '@/data/assets'
import { CRAFT } from '@/data/content'
import { getSection } from '@/data/site'
import { useScrollScene } from '@/hooks/useScrollScene'

/**
 * From inspiration to the finished piece. On desktop with motion allowed the
 * stage pins and the four steps play like a film: each new photograph rises
 * over the last while its text takes over, with a counter and a rail that
 * fill as you go. Phones, tablets and reduced motion get the same four steps
 * as a plain sequence (the `data-pinned` attribute switches the layout).
 */
export function Craftsmanship() {
  const meta = getSection('atelier')
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ q, isDesktop }) => {
    const wrap = q('[data-craft]')[0]
    const stage = q('[data-craft-stage]')[0]
    if (!isDesktop || !wrap || !stage) return
    wrap.dataset.pinned = ''
    const media = q('[data-craft-media]')
    const inner = q('[data-craft-inner]')
    const texts = q('[data-craft-text]')
    const count = q('[data-craft-count]')[0]
    const steps = media.length

    gsap.set(media.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' })
    gsap.set(texts.slice(1), { autoAlpha: 0, y: 40 })

    const tl = gsap.timeline({
      defaults: { ease: EASE.linear },
      // Timeline (not ScrollTrigger) update, so the counter follows the scrub as it settles;
      // it changes when the new text arrives (0.1 + 0.22 into each step).
      onUpdate: () => {
        const n = String(gsap.utils.clamp(1, steps, Math.floor(tl.time() - 0.32) + 2)).padStart(2, '0')
        if (count && count.textContent !== n) count.textContent = n
      },
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${window.innerHeight * (steps - 1) * 1.1}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    })
    for (let k = 1; k < steps; k++) {
      const at = k - 1 + 0.1
      tl.to(texts[k - 1] ?? [], { autoAlpha: 0, y: -32, duration: 0.2, ease: EASE.silk }, at)
        .fromTo(media[k] ?? [], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: EASE.silk }, at)
        .fromTo(inner[k] ?? [], { scale: 1.18 }, { scale: 1, duration: 0.9, ease: EASE.settle }, at)
        .to(inner[k - 1] ?? [], { scale: 1.08, yPercent: -4, duration: 0.8 }, at)
        .fromTo(texts[k] ?? [], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: EASE.luxe }, at + 0.22)
    }
    tl.fromTo(q('[data-craft-rail]'), { scaleY: 0 }, { scaleY: 1, duration: steps - 1 + 0.1 }, 0)
    tl.to({}, { duration: 0.2 })

    return () => {
      delete wrap.dataset.pinned
    }
  })

  return (
    <Section ref={ref} id="atelier" tone="ivory" className="overflow-hidden">
      <Container>
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div data-rise className="lg:col-span-7">
            <Eyebrow index={meta.index} tone="gold">
              {meta.label}
            </Eyebrow>
            <DisplayHeading id="atelier-title" size="xl" className="mt-8">
              {CRAFT.title[0]} <em>{CRAFT.title[1]}</em>
            </DisplayHeading>
          </div>
          <p data-rise className="text-ink-muted lg:col-span-4 lg:col-start-9">
            {CRAFT.intro}
          </p>
        </header>
      </Container>

      <div data-craft className="group/craft mt-16 lg:mt-24">
        <div data-craft-stage className="container-luxe relative group-data-[pinned]/craft:h-svh group-data-[pinned]/craft:pt-[calc(var(--spacing-header)+1rem)] group-data-[pinned]/craft:pb-10">
          <ol className="grid gap-16 sm:gap-20 group-data-[pinned]/craft:relative group-data-[pinned]/craft:block group-data-[pinned]/craft:h-full">
            {CRAFT.steps.map((step, i) => (
              <li key={step.numeral} className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8 group-data-[pinned]/craft:absolute group-data-[pinned]/craft:inset-0">
                <figure data-craft-media className="relative aspect-[4/3] overflow-hidden bg-plum-950 lg:col-span-7 lg:col-start-6 group-data-[pinned]/craft:aspect-auto group-data-[pinned]/craft:h-full">
                  <div data-craft-inner className="absolute inset-0">
                    {step.media.kind === 'film' ? (
                      <AmbientVideo film={FILMS.craft} still={PHOTOS.atelierSetting} focus="50% 50%" stillFocus="58% 45%" controlsClassName="top-4 left-4 text-pearl" />
                    ) : (
                      <Photo photo={PHOTOS[step.media.image]} alt={step.media.alt} focus={step.media.focus} sizes="(min-width: 1024px) 58vw, 100vw" />
                    )}
                  </div>
                  <figcaption className="sr-only">{step.stage}</figcaption>
                </figure>
                <div data-craft-text className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
                  <p className="eyebrow text-champagne-600">
                    <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span aria-hidden="true" className="mx-3 inline-block h-px w-8 bg-champagne-400 align-middle" />
                    {step.stage}
                  </p>
                  <h3 className="mt-6 font-display text-display-md font-light">
                    <span className="mr-3 text-champagne-600 italic">{step.numeral}.</span>
                    {step.name}
                  </h3>
                  <p className="mt-5 max-w-sm text-ink-muted">{step.text}</p>
                  <p className="eyebrow mt-8 text-[0.625rem] text-ink-muted">At the bench · {step.hours}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Pinned only: counter and progress rail */}
          <div aria-hidden="true" className="absolute bottom-10 left-gutter hidden items-end gap-5 group-data-[pinned]/craft:flex">
            <span className="relative block h-24 w-px bg-line">
              <span data-craft-rail className="absolute inset-0 origin-top bg-plum-900" />
            </span>
            <span className="font-display text-display-sm leading-none font-light tabular-nums">
              <span data-craft-count>01</span>
              <span className="text-ink-muted"> / {String(CRAFT.steps.length).padStart(2, '0')}</span>
            </span>
          </div>
        </div>
      </div>

      <Container>
        <figure className="mx-auto mt-24 max-w-narrow text-center lg:mt-32">
          <span data-line aria-hidden="true" className="rule-champagne mx-auto block w-40" />
          <blockquote data-rise className="mt-10 font-display text-display-md font-light italic">
            “{CRAFT.quote}”
          </blockquote>
          <figcaption data-rise className="mt-8">
            <span className="font-display text-xl">{CRAFT.quoteBy.name}</span>
            <span className="eyebrow mt-2 block text-ink-muted">{CRAFT.quoteBy.role}</span>
          </figcaption>
        </figure>
      </Container>
    </Section>
  )
}
