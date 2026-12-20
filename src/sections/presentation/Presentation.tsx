import { useEffect, useRef, useState } from 'react'
import { Container, Eyebrow, Section } from '@/components'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { PHOTOS } from '@/data/assets'
import { CARE, PRESENTATION } from '@/data/content'
import { getSection } from '@/data/site'
import { useScrollScene } from '@/hooks/useScrollScene'
import { cn } from '@/lib/cn'

const CHAPTERS = PRESENTATION.chapters

/**
 * The presentation: box, ribbon, reveal, correspondence. On desktop a sticky
 * frame cross-fades between the three packaging photographs as each chapter
 * reaches the middle of the screen (IntersectionObserver, CSS position:
 * sticky; no extra GSAP pin). Below lg each chapter carries its own photo.
 * Ends with general jewellery-care guidance (#care).
 */
export function Presentation() {
  const meta = getSection('presentation')
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useScrollScene(ref)

  useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>('[data-chapter]')
    if (!items?.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.chapter))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const shown = CHAPTERS[active] ?? CHAPTERS[0]

  return (
    <Section ref={ref} id="presentation" tone="lavender">
      <Container>
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6">
            <Eyebrow index={meta.index} tone="gold">
              {meta.label}
            </Eyebrow>
            <h2 id="presentation-title" data-rise className="mt-8 font-display text-display-lg font-light">
              {PRESENTATION.title[0]} <em className="font-normal italic text-plum-700">{PRESENTATION.title[1]}</em>
            </h2>
          </div>
          <p data-rise className="max-w-md self-end text-ink-muted lg:col-span-4 lg:col-start-9">
            {PRESENTATION.intro}
          </p>
        </div>

        <div className="mt-16 grid lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          {/* Sticky frame (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--spacing-header)+1.5rem)]">
              {/* Height-led so the whole frame always fits the screen */}
              <Stage tone="ivory" className="aspect-[4/5] h-[min(calc(100svh-var(--spacing-header)-6rem),52rem)] max-w-full">
                {(['packagingClosed', 'packagingOpen', 'stationery'] as const).map((key) => (
                  <div
                    key={key}
                    aria-hidden={shown?.image !== key}
                    className={cn(
                      'absolute inset-0 transition-opacity duration-(--duration-slow) ease-luxe motion-reduce:transition-none',
                      shown?.image === key ? 'opacity-100' : 'opacity-0',
                    )}
                  >
                    <Photo
                      photo={PHOTOS[key]}
                      focus={shown?.image === key ? shown.focus : undefined}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className={cn('transition-[object-position] duration-(--duration-cinematic) ease-luxe', shown?.id === 'ribbon' && key === 'packagingClosed' && 'scale-110')}
                    />
                  </div>
                ))}
              </Stage>
              <p className="mt-4 flex items-center gap-4 text-caption text-ink-muted" aria-hidden="true">
                <span className="tabular-nums">
                  {String(active + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}
                </span>
                <span className="h-px flex-1 bg-line">
                  <span className="block h-px origin-left bg-plum-900 transition-transform duration-(--duration-slow) ease-luxe" style={{ transform: `scaleX(${(active + 1) / CHAPTERS.length})` }} />
                </span>
              </p>
            </div>
          </div>

          <ol className="lg:col-span-5 lg:col-start-8">
            {CHAPTERS.map((c, i) => (
              <li key={c.id} data-chapter={i} className="flex flex-col justify-center border-t border-plum-900/15 py-10 first:border-t-0 lg:min-h-[70svh] lg:py-0">
                <figure data-mask="up" className="mb-8 lg:hidden">
                  <Stage tone="ivory" className="aspect-[4/3]">
                    <Photo photo={PHOTOS[c.image]} alt={PHOTOS[c.image].alt} focus={c.focus} sizes="100vw" />
                  </Stage>
                </figure>
                <p className="eyebrow text-champagne-600 tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                <h3 className={cn('mt-4 font-display text-display-md font-light transition-colors duration-(--duration-base)', i === active ? 'lg:text-plum-900' : 'lg:text-plum-900/45')}>
                  {c.title}
                </h3>
                <p className="mt-5 max-w-md text-ink-muted">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Care: general guidance, no service promise */}
        <div id="care" className="mt-section-sm scroll-mt-[calc(var(--spacing-header)+1rem)] border-t border-plum-900/15 pt-14">
          <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
            <div data-rise className="lg:col-span-4">
              <h3 className="font-display text-display-sm font-light">{CARE.title}</h3>
              <p className="mt-4 max-w-sm text-ink-muted">{CARE.intro}</p>
            </div>
            <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {CARE.points.map((p, i) => (
                <li data-rise key={p.title}>
                  <p className="eyebrow text-champagne-600 tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-3 font-display text-xl">{p.title}</p>
                  <p className="mt-2 text-caption text-ink-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}
