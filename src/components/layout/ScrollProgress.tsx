import { useRef } from 'react'
import { EASE, gsap, matchMotion, useGSAP } from '@/animations'

/**
 * A champagne hairline across the very top of the viewport that fills with
 * page progress. Decorative; hidden for reduced motion.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      matchMotion(({ motionOK }) => {
        if (!motionOK || !ref.current) return
        gsap.fromTo(
          ref.current,
          { scaleX: 0 },
          { scaleX: 1, ease: EASE.linear, scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 } },
        )
      })
    },
    { scope: ref },
  )
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-60 h-px origin-left scale-x-0 bg-champagne-400 motion-reduce:hidden" />
}
