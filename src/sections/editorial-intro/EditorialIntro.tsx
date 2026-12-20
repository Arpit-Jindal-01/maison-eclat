import { useRef } from 'react'
import { EASE, gsap } from '@/animations'
import { Container, Eyebrow, Section } from '@/components'
import { Photo } from '@/components/media/Photo'
import { PHOTOS } from '@/data/assets'
import { STORY } from '@/data/content'
import { getSection } from '@/data/site'
import { useScrollScene } from '@/hooks/useScrollScene'

/** Each word in its own span (whitespace kept as text) so it can light up while you read. */
function Words({ text }: { text: string }) {
  return text.split(/(\s+)/).map((t, i) => (/^\s+$/.test(t) || !t ? t : <span key={i} data-word>{t}</span>))
}

/** Brand story: outlined founding year, arched atelier portrait, editorial statement and facts. */
export function EditorialIntro() {
  const meta = getSection('maison')
  const ref = useRef<HTMLElement>(null)

  useScrollScene(ref, ({ q }) => {
    // Words light up in reading order as the statement crosses the viewport.
    gsap.fromTo(
      q('[data-word]'),
      { opacity: 0.14 },
      { opacity: 1, ease: EASE.linear, stagger: 0.1, scrollTrigger: { trigger: q('#maison-title')[0], start: 'top 78%', end: 'bottom 42%', scrub: true } },
    )
  })

  return (
    <Section ref={ref} id="maison" tone="ivory">
      <Container className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <Eyebrow index={meta.index} tone="gold">
            {meta.label}
          </Eyebrow>
          <p data-rise aria-hidden="true" className="text-outline mt-10 font-display text-display-xl font-light text-champagne-400 lg:mt-14">
            Éclat
          </p>
          <div className="mt-10 hidden max-w-[20rem] lg:block">
            <figure>
              <div data-mask="up" className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-plum-950">
                <Photo photo={PHOTOS.atelierBench} focus="47% 50%" sizes="20rem" />
                <div aria-hidden="true" className="absolute inset-3 rounded-t-full border border-pearl/25" />
              </div>
              <figcaption className="mt-3 text-caption text-ink-muted">At the setting bench.</figcaption>
            </figure>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <h2 id="maison-title" className="font-display text-display-md font-light">
            {STORY.statement.map((part, i) =>
              typeof part === 'string' ? (
                <Words key={i} text={part} />
              ) : (
                <em key={i} className="font-normal italic text-plum-700">
                  <Words text={part.em} />
                </em>
              ),
            )}
          </h2>
          <div className="mt-12 grid gap-6 text-ink-muted sm:grid-cols-2 sm:gap-10">
            {STORY.body.map((p) => (
              <p data-rise key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <p data-rise className="mt-10 flex items-center gap-4">
            <span className="font-display text-2xl italic">{STORY.signature.name}</span>
            <span aria-hidden="true" className="h-px w-8 bg-champagne-400" />
            <span className="eyebrow text-ink-muted">{STORY.signature.role}</span>
          </p>

          <figure className="mt-12 lg:hidden">
            <div data-mask="up" className="relative aspect-[4/3] overflow-hidden bg-plum-950">
              <Photo photo={PHOTOS.atelierBench} focus="40% 50%" sizes="100vw" />
            </div>
            <figcaption className="mt-3 text-caption text-ink-muted">At the setting bench.</figcaption>
          </figure>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 lg:col-span-12 lg:grid-cols-4">
          {STORY.stats.map((s) => (
            <div data-rise key={s.label} className="flex flex-col-reverse justify-end border-t border-line pt-6">
              <dt className="eyebrow mt-3 text-ink-muted">{s.label}</dt>
              <dd className="font-display text-display-md font-light">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  )
}
