import { useRef } from 'react'
import { Container, Eyebrow, Section } from '@/components'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { PHOTOS } from '@/data/assets'
import { JOURNAL } from '@/data/content'
import { getSection } from '@/data/site'
import { useScrollScene } from '@/hooks/useScrollScene'

/**
 * The Éclat Journal. No article exists yet, so entries are topics marked
 * "Forthcoming": no dates, authors or invented facts. An entry becomes a link
 * once it has `status: 'published'` and an `href` (src/data/content.ts).
 */
export function JournalSection() {
  const meta = getSection('journal')
  const ref = useRef<HTMLElement>(null)
  useScrollScene(ref)
  const [lead, ...rest] = JOURNAL.entries

  return (
    <Section ref={ref} id="journal" tone="pearl">
      <Container>
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
          <figure data-mask="up" className="lg:col-span-5">
            <Stage tone="ivory" className="aspect-[4/5]">
              <Photo photo={PHOTOS.journal} focus="50% 45%" sizes="(min-width: 1024px) 40vw, 100vw" />
            </Stage>
          </figure>
          <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7">
            <Eyebrow index={meta.index} tone="gold">
              {meta.label}
            </Eyebrow>
            <h2 id="journal-title" data-rise className="mt-8 font-display text-display-lg font-light">
              The Éclat <em className="font-normal italic text-plum-700">Journal</em>
            </h2>
            <p data-rise className="mt-6 max-w-md text-ink-muted">
              {JOURNAL.intro}
            </p>
            {lead && (
              <article data-rise className="mt-12 border-t border-line pt-8">
                <p className="eyebrow flex items-center gap-3 text-[0.625rem]">
                  <span className="text-champagne-600">{lead.topic}</span>
                  <span className="rounded-pill border border-line px-2.5 py-1 text-ink-muted">Forthcoming</span>
                </p>
                <h3 className="mt-4 font-display text-display-sm font-light">{lead.title}</h3>
                <p className="mt-3 max-w-md text-ink-muted">{lead.summary}</p>
              </article>
            )}
          </div>
        </div>

        <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-x-8">
          {rest.map((e) => (
            <li key={e.id} data-rise>
              <article className="group">
                <Stage tone="lavender" className="aspect-[4/5]">
                  <Photo photo={PHOTOS[e.image]} alt="" focus={e.focus} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="grayscale-[35%]" />
                  <span className="eyebrow absolute top-4 left-4 rounded-pill bg-pearl/85 px-2.5 py-1 text-[0.5625rem] text-ink-muted backdrop-blur-sm">Forthcoming</span>
                </Stage>
                <p className="eyebrow mt-5 text-[0.625rem] text-champagne-600">{e.topic}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight">{e.title}</h3>
                <p className="mt-2 text-caption text-ink-muted">{e.summary}</p>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
