import { mq } from '@/lib/breakpoints'
import { gsap, ScrollTrigger } from './gsap'

export type MotionConditions = {
  /** User accepts motion. */
  motionOK: boolean
  /** User asked for reduced motion. */
  reduced: boolean
  /** Viewport ≥ lg (1024px). */
  isDesktop: boolean
}

/**
 * Wraps gsap.matchMedia with the project's standard conditions so every
 * timeline can branch on reduced motion and viewport size. Animations are
 * reverted automatically when a condition stops matching.
 *
 * Call inside useGSAP() so the returned context is cleaned up with the scope.
 *
 * @example
 * useGSAP(() => {
 *   matchMotion(({ motionOK, isDesktop }) => {
 *     if (!motionOK) return
 *     gsap.from('.title', { yPercent: 100 })
 *   })
 * }, { scope: ref })
 */
let refreshQueued = false
/** One ScrollTrigger.refresh for all sections rebuilt in the same frame. */
function queueRefresh() {
  if (refreshQueued) return
  refreshQueued = true
  requestAnimationFrame(() => {
    refreshQueued = false
    ScrollTrigger.refresh()
  })
}

export function matchMotion(setup: (conditions: MotionConditions) => void | (() => void)) {
  const mm = gsap.matchMedia()
  let first = true
  mm.add(
    {
      motionOK: mq.motionOK,
      reduced: mq.reducedMotion,
      isDesktop: mq.up('lg'),
    },
    (ctx) => {
      const conditions = ctx.conditions as MotionConditions
      if (first) {
        first = false
        return setup(conditions)
      }
      // A later match (breakpoint crossed, reduced-motion toggled): every section's
      // matchMedia fires in turn, so building now would create triggers while
      // sections further down are still mid-revert (ScrollTrigger then reads a
      // trigger that no longer exists). Rebuild on the next frame, inside this
      // context so it is still reverted, then refresh once.
      let live = true
      const id = requestAnimationFrame(() => {
        if (!live) return
        ctx.add(() => setup(conditions))
        queueRefresh()
      })
      return () => {
        live = false
        cancelAnimationFrame(id)
      }
    },
  )
  return mm
}
