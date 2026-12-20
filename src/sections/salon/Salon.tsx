import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Button, Container, Eyebrow, Section } from '@/components'
import { Photo } from '@/components/media/Photo'
import { PHOTOS } from '@/data/assets'
import { SALON } from '@/data/content'
import { getSection } from '@/data/site'
import { useScrollScene } from '@/hooks/useScrollScene'
import { useStore } from '@/state/context'

/** The salon (boutique-01), the consultation invitation and the closing brand statement. */
export function Salon() {
  const meta = getSection('salon')
  const ref = useRef<HTMLElement>(null)
  const { openConsult } = useStore()
  useScrollScene(ref)

  return (
    <Section ref={ref} id="salon" tone="ivory">
      <Container width="wide">
        <figure data-mask="up" className="relative aspect-[4/3] overflow-hidden bg-ivory-deep sm:aspect-[16/9]">
          <div data-media data-parallax="0.08" className="absolute inset-0">
            <Photo photo={PHOTOS.boutique} focus="50% 55%" sizes="100vw" />
          </div>
        </figure>
      </Container>
      <Container className="mt-14 grid gap-y-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Eyebrow index={meta.index} tone="gold">
            {meta.label}
          </Eyebrow>
          <h2 id="salon-title" data-rise className="mt-8 font-display text-display-lg font-light">
            {SALON.title[0]} <em className="font-normal italic text-plum-700">{SALON.title[1]}</em>
          </h2>
        </div>
        <div data-rise className="self-end lg:col-span-5 lg:col-start-8">
          <p className="text-lead text-ink-muted">{SALON.text}</p>
          <Button className="mt-10" onClick={() => openConsult()} icon={<ArrowRight className="size-4" strokeWidth={1.25} />}>
            {SALON.cta}
          </Button>
        </div>
      </Container>

      {/* Closing statement */}
      <Container className="mt-section text-center">
        <span data-rise aria-hidden="true" className="mx-auto block h-16 w-px bg-champagne-400" />
        <p data-rise className="mt-10 font-display text-display-xl font-light">
          {SALON.closing[0]} <em className="font-normal italic text-plum-700">{SALON.closing[1]}</em>
        </p>
        <p data-rise className="mx-auto mt-8 max-w-md text-ink-muted">
          {SALON.closingText}
        </p>
      </Container>
    </Section>
  )
}
