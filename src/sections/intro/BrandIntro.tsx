import { useLenis } from 'lenis/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BRAND } from '@/data/site'
import { INTRO_KEY, INTRO_MS, INTRO_WILL_PLAY } from './introState'

const SKIP_MS = 600

/**
 * Brand prelude: over plum, a soft champagne light drifts in, the wordmark
 * rises letter by letter, a hairline draws and a single sheen of light crosses
 * it; then the curtain lifts into the hero. About three seconds.
 *
 * Never a wait: a visible "Skip introduction" control (and any key, or a
 * click anywhere) lifts the curtain at once, and the hero's entrance is
 * re-timed to start right then. Plays once per session, only when the visit
 * starts on the home page, and never with reduced motion (see introState).
 */
export function BrandIntro() {
  const [state, setState] = useState<'playing' | 'leaving' | 'gone'>(INTRO_WILL_PLAY ? 'playing' : 'gone')
  const started = useRef(0)
  const lenis = useLenis()

  const skip = useCallback(() => {
    setState((s) => (s === 'playing' ? 'leaving' : s))
    // The hero entrance was scheduled after the full prelude: start it now instead.
    const elapsed = (performance.now() - started.current) / 1000
    document.documentElement.style.setProperty('--hero-delay', `${Math.max(0, elapsed + 0.1).toFixed(2)}s`)
  }, [])

  useEffect(() => {
    if (state === 'gone') return
    if (state === 'leaving') {
      const t = window.setTimeout(() => setState('gone'), SKIP_MS)
      return () => window.clearTimeout(t)
    }
    started.current = performance.now()
    sessionStorage.setItem(INTRO_KEY, '1')
    window.scrollTo(0, 0)
    lenis?.stop()
    const t = window.setTimeout(() => setState('gone'), INTRO_MS)
    window.addEventListener('keydown', skip)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', skip)
    }
  }, [state, lenis, skip])

  useEffect(() => {
    if (state === 'gone') lenis?.start()
  }, [state, lenis])

  if (state === 'gone') return null

  return (
    <div
      onClick={skip}
      className={`intro fixed inset-0 z-200 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-plum-950 text-pearl${state === 'leaving' ? ' intro--leaving' : ''}`}
    >
      <span aria-hidden="true" className="intro__glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="relative flex flex-col items-center">
        <p className="relative overflow-hidden font-display text-[clamp(1.75rem,1rem+3.5vw,4rem)] font-light tracking-[0.32em]">
          {Array.from(BRAND.wordmark).map((ch, i) => (
            <span key={i} className="intro__letter" style={{ animationDelay: `${0.15 + i * 0.05}s` }}>
              {ch === ' ' ? '\u00a0' : ch}
            </span>
          ))}
          <span className="intro__sheen pointer-events-none absolute inset-0" />
        </p>
        <span className="intro__line mt-6 block h-px w-40 bg-champagne-400 sm:w-64" />
        <p className="intro__meta eyebrow mt-6 text-lavender-200">Haute Joaillerie</p>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          skip()
        }}
        className="intro__skip eyebrow absolute bottom-8 left-1/2 -translate-x-1/2 rounded-pill px-5 py-3 text-lavender-200 transition-colors hover:text-pearl focus-visible:text-pearl"
      >
        Skip introduction
      </button>
    </div>
  )
}
