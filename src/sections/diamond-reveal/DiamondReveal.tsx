import { ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { EASE, gsap, matchMotion, useGSAP } from '@/animations'
import { Button, Eyebrow, Section } from '@/components'
import { ScrollVideo, type ScrollVideoStatus } from '@/components/media/ScrollVideo'
import { FILMS } from '@/data/assets'
import { DIAMOND } from '@/data/content'
import { getSection } from '@/data/site'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { mq } from '@/lib/breakpoints'
import { cn } from '@/lib/cn'

/** Scroll distance of the pinned sequence, in viewport heights. */
const PIN_LENGTH = 2.9
/** Portion of the pin spent opening the frame before the film starts. */
const OPEN = 0.12

function Note({ note, align }: { note: (typeof DIAMOND.notes)[number]; align: 'left' | 'right' }) {
  return (
    <div data-note className={align === 'right' ? 'lg:text-right' : ''}>
      <div className={cn('flex items-center gap-4', align === 'right' && 'lg:flex-row-reverse')}>
        <span className="eyebrow text-champagne-400">{note.label}</span>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-champagne-400/40 lg:block" />
      </div>
      <p className="mt-3 font-display text-display-sm font-light">{note.value}</p>
      <p className={cn('mt-2 max-w-[16rem] text-caption text-lavender-200', align === 'right' && 'lg:ml-auto')}>{note.detail}</p>
    </div>
  )
}

/**
 * The stone. On desktop with motion allowed, the section pins and the macro
 * film's playhead follows the scroll: from inside the stone out to the
 * finished solitaire, with the four Cs arriving in turn. Phones, reduced
 * motion and load errors get the film's final frame with every note visible.
 */
export function DiamondReveal() {
  const meta = getSection('diamond')
  const section = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const desktop = useMediaQuery(mq.up('lg'))
  const reduced = useMediaQuery(mq.reducedMotion)
  const cinematic = desktop && !reduced
  const [status, setStatus] = useState<ScrollVideoStatus>('idle')
  const [left, right] = [DIAMOND.notes.slice(0, 2), DIAMOND.notes.slice(2)]

  useGSAP(
    () => {
      matchMotion(({ motionOK, isDesktop }) => {
        if (!motionOK || !isDesktop) return
        const q = gsap.utils.selector(section)
        const notes = q('[data-note]')

        const tl = gsap.timeline({
          defaults: { ease: EASE.linear },
          scrollTrigger: {
            trigger: q('[data-stage]')[0],
            start: 'top top',
            end: () => `+=${window.innerHeight * PIN_LENGTH}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              progress.current = gsap.utils.clamp(0, 1, (self.progress - OPEN) / (0.9 - OPEN))
            },
          },
        })

        tl.fromTo(q('[data-frame]'), { clipPath: 'inset(16% 26% 16% 26%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: OPEN, ease: EASE.silk }, 0)
          .fromTo(q('[data-meter]'), { scaleX: 0 }, { scaleX: 1, duration: 1 - OPEN }, OPEN)
        notes.forEach((n, i) => {
          tl.fromTo(n, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: EASE.luxe }, 0.24 + i * 0.15)
        })
        tl.fromTo(q('[data-cta]'), { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.82)
        // Hand-off: the plum stage dissolves into the pearl of the collections that follow.
        tl.fromTo(q('[data-wash]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07, ease: EASE.silk }, 0.93)
      })
    },
    { scope: section },
  )

  return (
    <Section ref={section} id="diamond" tone="plum" padded={false} className="overflow-hidden">
      <div data-stage className="relative flex flex-col py-section lg:h-svh lg:min-h-[44rem] lg:pt-[calc(var(--spacing-header)+1.5rem)] lg:pb-8">
        <div className="container-luxe text-center">
          <Eyebrow index={meta.index} tone="inverse" className="justify-center">
            {meta.label}
          </Eyebrow>
          <h2 id="diamond-title" className="mt-6 font-display text-display-lg font-light lg:text-display-md">
            {DIAMOND.title[0]} <em className="font-normal italic text-champagne-200">{DIAMOND.title[1]}</em>
          </h2>
          <p className="mx-auto mt-4 max-w-prose text-lavender-200 lg:hidden">{DIAMOND.intro}</p>
        </div>

        <div className="container-wide mt-12 grid gap-12 lg:mt-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_min(50rem,54vw)_1fr] lg:items-center lg:gap-10">
          <div className="order-2 grid grid-cols-2 gap-8 lg:order-1 lg:grid-cols-1 lg:gap-20">
            {left.map((n) => (
              <Note key={n.label} note={n} align="left" />
            ))}
          </div>

          <figure className="order-1 lg:order-2">
            <div data-frame className="relative aspect-video w-full overflow-hidden bg-plum-900">
              <ScrollVideo
                film={FILMS.diamond}
                fallback={FILMS.diamond.end}
                fallbackAlt="The Lumière solitaire on white marble, its shadow falling across the stone"
                progress={progress}
                active={cinematic}
                onStatus={setStatus}
              />
              <span aria-hidden="true" className="pointer-events-none absolute inset-3 border border-pearl/15" />
            </div>
            <figcaption className="mt-4 flex items-center gap-4 text-[0.625rem]">
              <span className="eyebrow shrink-0 text-lavender-200/80">{cinematic ? 'Scroll · the heart of the stone' : 'The Lumière solitaire'}</span>
              {cinematic && (
                <span aria-hidden="true" className="relative h-px flex-1 bg-pearl/15">
                  <span data-meter className="absolute inset-0 origin-left bg-champagne-400" />
                </span>
              )}
              {cinematic && status === 'loading' && <span className="eyebrow shrink-0 text-lavender-200/60">Loading film</span>}
            </figcaption>
          </figure>

          <div className="order-3 grid grid-cols-2 gap-8 lg:grid-cols-1 lg:gap-20">
            {right.map((n) => (
              <Note key={n.label} note={n} align="right" />
            ))}
          </div>
        </div>

        <div data-cta className="mt-14 flex justify-center lg:mt-6">
          <Button variant="inverse" href="#collections" icon={<ArrowRight className="size-4" strokeWidth={1.25} />}>
            Find your stone
          </Button>
        </div>
        <div data-wash aria-hidden="true" className="pointer-events-none invisible absolute inset-0 bg-pearl opacity-0" />
      </div>
    </Section>
  )
}
