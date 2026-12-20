import { ArrowDown, ArrowRight } from 'lucide-react'
import { useRef, type CSSProperties } from 'react'
import { EASE, gsap } from '@/animations'
import { Button, Container, Section } from '@/components'
import { AmbientVideo } from '@/components/media/AmbientVideo'
import { FILMS, PHOTOS } from '@/data/assets'
import { HERO } from '@/data/content'
import { useScrollScene } from '@/hooks/useScrollScene'
import { useStore } from '@/state/context'
import { mq } from '@/lib/breakpoints'
import '@/sections/intro/introState'

const i = (n: number) => ({ '--i': n }) as CSSProperties

/**
 * Full-screen cinematic hero. The parure film plays edge to edge behind a
 * plum scrim; the headline rises line by line once the brand curtain lifts.
 * Phones, reduced motion and Save-Data get an art-directed still instead.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { openConsult } = useStore()

  useScrollScene(ref, ({ q, isDesktop }) => {
    const section = ref.current
    if (!section) return
    const k = isDesktop ? 1 : 0.5
    const scrub = { trigger: section, start: 'top top', end: 'bottom top', scrub: true }
    // Push-in: the film scales and sinks while the copy lifts away faster.
    gsap.fromTo(q('[data-hero-parallax]'), { scale: 1, yPercent: 0 }, { scale: 1 + 0.08 * k, yPercent: 8 * k, ease: EASE.linear, scrollTrigger: scrub })
    gsap.fromTo(q('[data-hero-copy]'), { yPercent: 0, opacity: 1 }, { yPercent: -18 * k, opacity: 0, ease: EASE.linear, scrollTrigger: { ...scrub, end: '75% top' } })

    // Cursor light (fine pointer, desktop only): a warm glow drifts after the pointer.
    const light = q('[data-hero-light]')[0]
    if (!isDesktop || !light || !window.matchMedia(mq.finePointer).matches) return
    const x = gsap.quickTo(light, 'x', { duration: 1.2, ease: EASE.settle })
    const y = gsap.quickTo(light, 'y', { duration: 1.2, ease: EASE.settle })
    const move = (e: PointerEvent) => {
      const r = section.getBoundingClientRect()
      x(e.clientX - r.left)
      y(e.clientY - r.top)
    }
    const enter = () => gsap.to(light, { autoAlpha: 1, duration: 0.8, ease: EASE.settle })
    const leave = () => gsap.to(light, { autoAlpha: 0, duration: 0.8, ease: EASE.settle })
    section.addEventListener('pointermove', move)
    section.addEventListener('pointerenter', enter)
    section.addEventListener('pointerleave', leave)
    return () => {
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerenter', enter)
      section.removeEventListener('pointerleave', leave)
    }
  })

  return (
    <Section
      ref={ref}
      id="hero"
      tone="plum"
      padded={false}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-plum-950"
    >
      {/* Film */}
      {/* Phones: the still fills the top of the screen and fades into plum below the type. */}
      <div data-hero-parallax className="absolute inset-x-0 top-0 -z-10 h-[60svh] origin-top md:inset-0 md:h-auto">
      <div className="hero-media absolute inset-0">
        <AmbientVideo
          film={FILMS.hero}
          still={PHOTOS.heroStill}
          stillBelow="md"
          priority
          focus="50% 55%"
          stillFocus="50% 74%"
          controlsClassName="right-gutter top-[calc(var(--spacing-header)+1.25rem)] text-plum-900"
        />
        {/* Scrims: light at the top for the header, plum at the foot for type. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-pearl/55 to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[62%] bg-linear-to-r from-plum-950/70 via-plum-950/25 to-transparent md:block" />
        <div data-hero-light aria-hidden="true" className="hero-light" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[72%] bg-linear-to-t from-plum-950 via-plum-950/50 to-transparent md:h-[62%] md:from-plum-950/90 md:via-plum-950/45" />
      </div>
      </div>

      <Container data-hero-copy width="wide" className="flex flex-1 flex-col justify-end pt-header pb-10 text-pearl lg:pb-14">
        <p className="eyebrow reveal-soft text-champagne-200" style={i(0)}>
          {HERO.eyebrow}
        </p>
        <h1 id="hero-title" className="mt-5 font-display text-display-2xl font-light lg:mt-6">
          <span className="reveal-line" style={i(1)}>
            <span>{HERO.titleLines[0]}</span>
          </span>
          <span className="reveal-line" style={i(2)}>
            <span className="pl-[0.6em] sm:pl-[1.1em]">
              held <em className="font-normal italic text-champagne-200">forever.</em>
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:gap-12">
            <p className="reveal-soft max-w-[24rem] text-lead text-lavender-100" style={i(4)}>
              {HERO.lead}
            </p>
            <div className="reveal-soft flex flex-wrap items-center gap-x-8 gap-y-4" style={i(5)}>
              <Button variant="light" href={HERO.primaryCta.href} icon={<ArrowRight className="size-4" strokeWidth={1.25} />}>
                {HERO.primaryCta.label}
              </Button>
              <Button variant="link-inverse" onClick={() => openConsult()}>
                {HERO.secondaryCta.label}
              </Button>
            </div>
          </div>
          <p className="reveal-soft hidden text-right text-caption text-lavender-200 lg:block" style={i(6)}>
            <span className="eyebrow mr-3 text-champagne-200">{HERO.film.index}</span>
            <span className="font-display text-lg text-pearl italic">{HERO.film.title}</span>
            <span className="block">{HERO.film.detail}</span>
          </p>
        </div>
      </Container>

      {/* Meta rail */}
      <Container width="wide" className="reveal-soft pb-6 text-lavender-200" style={i(7)}>
        <div className="flex items-center justify-between gap-6 border-t border-pearl/20 pt-5">
          <p className="eyebrow">{HERO.meta[0]}</p>
          <a href="#maison" className="eyebrow group hidden items-center gap-3 transition-colors hover:text-pearl sm:flex">
            {HERO.meta[1]}
            <ArrowDown aria-hidden="true" className="size-3.5 transition-transform duration-(--duration-base) ease-luxe group-hover:translate-y-0.5" strokeWidth={1.25} />
          </a>
          <p className="eyebrow hidden sm:block">{HERO.meta[2]}</p>
        </div>
      </Container>
    </Section>
  )
}
