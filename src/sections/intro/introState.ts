import { mq } from '@/lib/breakpoints'

export const INTRO_KEY = 'maison-eclat:intro-seen'
/** Total prelude length; the curtain starts lifting at 2s and is gone by 3s. */
export const INTRO_MS = 3000

/** The visit starts on the home page (a shared product link opens straight onto the piece). */
const onHome = () => window.location.pathname.replace(/\/+$/, '') === import.meta.env.BASE_URL.replace(/\/+$/, '')

function compute() {
  try {
    return onHome() && !window.matchMedia(mq.reducedMotion).matches && !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return false
  }
}

/**
 * Decided once, at module load, before BrandIntro marks the session as seen,
 * so the hero can time its entrance to follow the curtain.
 */
export const INTRO_WILL_PLAY = compute()

/** The page-load sequence (header wordmark, hero film, type) starts after the curtain. */
if (typeof document !== 'undefined') document.documentElement.style.setProperty('--hero-delay', INTRO_WILL_PLAY ? '2.15s' : '0.15s')
