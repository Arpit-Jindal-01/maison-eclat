import { useLenis } from 'lenis/react'
import { useCallback } from 'react'
import { DURATION } from '@/animations/tokens'

/**
 * Scroll to an element or selector through Lenis when it is active, and fall
 * back to native scrolling (reduced motion: instant jump).
 */
export function useScrollTo() {
  const lenis = useLenis()
  return useCallback(
    (target: string | HTMLElement, offset = 0) => {
      if (lenis) {
        lenis.scrollTo(target, { offset, duration: DURATION.cinematic, force: true })
        return
      }
      const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
      el?.scrollIntoView({ block: 'start' })
    },
    [lenis],
  )
}
