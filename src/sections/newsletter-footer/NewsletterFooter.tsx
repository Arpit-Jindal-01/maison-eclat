import { ArrowRight, Check } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { DURATION, EASE, gsap, STAGGER } from '@/animations'
import { Container, Eyebrow } from '@/components'
import { FOOTER_LINKS, NEWSLETTER } from '@/data/content'
import { BRAND, getSection } from '@/data/site'
import { useStore } from '@/state/context'
import { useScrollScene } from '@/hooks/useScrollScene'

const YEAR = new Date().getFullYear()

/** Newsletter invitation, footer navigation and the monumental wordmark. */
export function NewsletterFooter() {
  const meta = getSection('contact')
  const emailId = useId()
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  const ref = useRef<HTMLElement>(null)
  const { open, openConsult } = useStore()

  useScrollScene(ref, ({ q }) => {
    // The signature: the monumental wordmark rises letter by letter.
    const letters = q('[data-letter]')
    gsap.fromTo(
      letters,
      { yPercent: 70, autoAlpha: 0 },
      {
        yPercent: 0,
        autoAlpha: 1,
        duration: DURATION.cinematic,
        ease: EASE.luxe,
        stagger: STAGGER.tight * 1.5,
        scrollTrigger: { trigger: q('[data-signature]')[0], start: 'top 92%', toggleActions: 'play none none none' },
      },
    )
  })

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')
    const valid = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    setState(valid ? 'done' : 'error')
  }

  return (
    <footer ref={ref} id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-plum-950 pt-section text-pearl">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div data-rise className="lg:col-span-6">
            <Eyebrow index={meta.index} tone="inverse">
              {meta.label}
            </Eyebrow>
            <h2 id="contact-title" className="mt-8 font-display text-display-lg font-light">
              {NEWSLETTER.title[0]} <em className="font-normal italic text-champagne-200">{NEWSLETTER.title[1]}</em>
            </h2>
            <p className="mt-6 max-w-md text-lavender-200">{NEWSLETTER.intro}</p>
          </div>

          <div data-rise className="lg:col-span-5 lg:col-start-8">
            {state === 'done' ? (
              <p role="status" className="flex items-start gap-4 text-lead text-lavender-100">
                <span className="grid size-10 shrink-0 place-items-center rounded-pill border border-champagne-400 text-champagne-400">
                  <Check aria-hidden="true" className="size-4" strokeWidth={1.5} />
                </span>
                {NEWSLETTER.success}
              </p>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <label htmlFor={emailId} className="eyebrow text-lavender-200">
                  Email address
                </label>
                <div className="field-line mt-3 flex items-center gap-4 border-b border-pearl/25 pb-3 text-champagne-400">
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={state === 'error'}
                    aria-describedby={`${emailId}-hint`}
                    onChange={() => state === 'error' && setState('idle')}
                    placeholder="you@example.com"
                    className="w-full bg-transparent font-display text-2xl font-light text-pearl placeholder:text-lavender-200/40 focus:outline-none"
                  />
                  <button type="submit" className="eyebrow group flex shrink-0 items-center gap-2 py-2 text-pearl">
                    Subscribe
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
                  </button>
                </div>
                <p id={`${emailId}-hint`} className={`mt-3 text-caption ${state === 'error' ? 'text-champagne-200' : 'text-lavender-200/70'}`}>
                  {state === 'error' ? 'Please enter a valid email address.' : NEWSLETTER.consent}
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="mt-24 grid gap-12 border-t border-line-inverse pt-14 sm:grid-cols-2 lg:mt-32 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-champagne-400">Consultations</p>
            <p className="mt-5 max-w-[16rem] text-lavender-200">Private appointments and remote consultations, on request.</p>
            <button type="button" onClick={() => openConsult()} className="group mt-5 inline-flex items-center gap-2 text-pearl">
              <span className="relative">
                Request a consultation
                <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-(--duration-base) ease-luxe group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
            </button>
          </div>
          {FOOTER_LINKS.map((group, gi) => (
            <nav key={group.title} aria-label={group.title} className={gi === 0 ? 'lg:col-span-2 lg:col-start-6' : 'lg:col-span-2'}>
              <p className="eyebrow text-champagne-400">{group.title}</p>
              <ul className="mt-5 space-y-3">
                {group.links.map((l) => (
                  <li key={l.label}>
                    {'href' in l ? (
                      <a href={l.href} className="text-lavender-200 transition-colors hover:text-pearl">
                        {l.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => (l.action === 'consult' ? openConsult() : open(l.action))}
                        className="text-left text-lavender-200 transition-colors hover:text-pearl"
                      >
                        {l.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      <p data-signature aria-hidden="true" className="mt-20 text-center font-display text-[12.4vw] leading-[0.8] font-light tracking-[0.02em] whitespace-nowrap text-lavender-200/12 select-none lg:mt-28">
        {Array.from(BRAND.wordmark).map((ch, i) => (
          <span key={i} data-letter className="inline-block">
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        ))}
      </p>

      <Container>
        <div className="flex flex-col gap-3 border-t border-line-inverse py-8 text-caption text-lavender-200/70 sm:flex-row sm:justify-between">
          <p>© {YEAR} Maison Éclat. A fictional house created for The UI Challenge.</p>
          <p>Bag, wishlist and forms are a front-end preview: nothing is charged or sent.</p>
        </div>
      </Container>
    </footer>
  )
}
