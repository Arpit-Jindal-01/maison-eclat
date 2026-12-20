import { type RefObject } from 'react'
import { DISTANCE, DURATION, EASE, gsap, matchMotion, ScrollTrigger, STAGGER, useGSAP } from '@/animations'

type Direction = 'up' | 'down' | 'left' | 'right'

const CLOSED: Record<Direction, string> = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 0% 0% 100%)',
  right: 'inset(0% 100% 0% 0%)',
}
const OPEN = 'inset(0% 0% 0% 0%)'

export type SceneContext = {
  /** Selector scoped to the section. */
  q: (selector: string) => HTMLElement[]
  isDesktop: boolean
}

/**
 * The scroll choreography for one section. Runs only when motion is allowed
 * (reduced motion leaves the static layout untouched) and is reverted on
 * unmount or when the media conditions change.
 *
 * Declarative markers handled for every section:
 * - `data-rise`            fade + rise when it enters; neighbours entering together stagger
 * - `data-mask="up|down|left|right"`  clip-path curtain opens; inner `[data-media]` (or img/video) settles from 1.12. Phones always open upward.
 * - `data-line`            hairline draws from the left (scaleX)
 * - `data-parallax="12"`   scrubbed vertical drift in yPercent (desktop only)
 *
 * `setup` adds the section's signature move and may return a cleanup.
 */
export function useScrollScene<T extends HTMLElement>(scope: RefObject<T | null>, setup?: (ctx: SceneContext) => void | (() => void)) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      matchMotion(({ motionOK, isDesktop }) => {
        if (!motionOK) return
        const q = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, root)

        // Rise: batched so cards entering on the same frame stagger.
        const rises = q('[data-rise]')
        if (rises.length) {
          // opacity, not autoAlpha: visibility:hidden would make links inside unfocusable until revealed.
          gsap.set(rises, { opacity: 0, y: DISTANCE.base })
          ScrollTrigger.batch(rises, {
            start: 'top 90%',
            // No `once`: a once-trigger that is already passed kills itself during
            // ScrollTrigger.refresh, corrupting the trigger list on breakpoint changes.
            onEnter: (els) =>
              gsap.to(els, { opacity: 1, y: 0, duration: DURATION.slow, ease: EASE.luxe, stagger: STAGGER.loose, overwrite: true }),
          })
        }

        // Curtains.
        q('[data-mask]').forEach((frame) => {
          const dir = (isDesktop ? frame.dataset.mask : 'up') as Direction
          const media = frame.querySelector<HTMLElement>('[data-media]') ?? frame.querySelector<HTMLElement>('img, video')
          const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 85%', toggleActions: 'play none none none' } })
          tl.fromTo(frame, { clipPath: CLOSED[dir] ?? CLOSED.up }, { clipPath: OPEN, duration: DURATION.cinematic, ease: EASE.silk })
          if (media) tl.fromTo(media, { scale: 1.12 }, { scale: 1, duration: DURATION.cinematic * 1.2, ease: EASE.luxe }, 0)
        })

        // Hairlines.
        q('[data-line]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: DURATION.slow, ease: EASE.silk, scrollTrigger: { trigger: line, start: 'top 92%', toggleActions: 'play none none none' } },
          )
        })

        // Parallax.
        if (isDesktop) {
          q('[data-parallax]').forEach((el) => {
            const amount = Number(el.dataset.parallax) || 10
            gsap.fromTo(
              el,
              { yPercent: amount / 2 },
              { yPercent: -amount / 2, ease: EASE.linear, scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
            )
          })
        }

        // A returned function runs when the scene is reverted (listeners etc.).
        return setup?.({ q, isDesktop })
      })
    },
    { scope },
  )
}
