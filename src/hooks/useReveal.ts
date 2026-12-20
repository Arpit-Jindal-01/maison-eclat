import { type RefObject } from 'react'
import { gsap, matchMotion, revealUp, showInstantly, useGSAP } from '@/animations'

/**
 * Reveals every `[data-reveal]` descendant of `scope` as it enters the
 * viewport. Elements with the same `data-reveal-group` value stagger together.
 * Reduced motion: content is shown immediately.
 *
 * @example
 * const ref = useRef<HTMLElement>(null)
 * useReveal(ref)
 * <section ref={ref}><h2 data-reveal>…</h2></section>
 */
export function useReveal<T extends HTMLElement>(scope: RefObject<T | null>) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]', root)
      if (!items.length) return

      matchMotion(({ motionOK }) => {
        if (!motionOK) {
          showInstantly(items)
          return
        }
        const groups = new Map<string, HTMLElement[]>()
        items.forEach((el, i) => {
          const key = el.dataset.revealGroup ?? `__${i}`
          groups.set(key, [...(groups.get(key) ?? []), el])
        })
        groups.forEach((els) => revealUp(els, { trigger: els[0] }))
      })
    },
    { scope },
  )
}
