/**
 * Reusable GSAP animation factories. Each preset:
 *  - accepts targets + optional overrides,
 *  - uses shared tokens (never ad-hoc easing),
 *  - returns the tween/timeline so callers can compose it,
 *  - must be called inside useGSAP (or matchMotion) for automatic cleanup.
 *
 * Presets assume motion is allowed; branch on reduced motion in the caller
 * (matchMotion) and call `showInstantly` for the reduced path.
 */
import { gsap } from './gsap'
import { DISTANCE, DURATION, EASE, STAGGER } from './tokens'

type Targets = gsap.TweenTarget
type TriggerOptions = ScrollTrigger.Vars

const defaultTrigger = (trigger: Element | string, overrides?: TriggerOptions): TriggerOptions => ({
  trigger,
  start: 'top 82%',
  toggleActions: 'play none none none',
  ...overrides,
})

/** Fade + rise. The workhorse for copy and small elements. */
export function revealUp(
  targets: Targets,
  {
    trigger,
    distance = DISTANCE.base,
    stagger = STAGGER.base,
    delay = 0,
    scrollTrigger,
  }: { trigger?: Element | string; distance?: number; stagger?: number; delay?: number; scrollTrigger?: TriggerOptions } = {},
) {
  return gsap.fromTo(
    targets,
    { autoAlpha: 0, y: distance },
    {
      autoAlpha: 1,
      y: 0,
      duration: DURATION.slow,
      ease: EASE.luxe,
      stagger,
      delay,
      scrollTrigger: trigger ? defaultTrigger(trigger, scrollTrigger) : undefined,
    },
  )
}

/** Clip-path curtain reveal for imagery. Direction is where the curtain opens toward. */
export function maskReveal(
  targets: Targets,
  {
    trigger,
    direction = 'up',
    scale = 1.12,
    scrollTrigger,
  }: { trigger?: Element | string; direction?: 'up' | 'down' | 'left' | 'right'; scale?: number; scrollTrigger?: TriggerOptions } = {},
) {
  const from = {
    up: 'inset(100% 0% 0% 0%)',
    down: 'inset(0% 0% 100% 0%)',
    left: 'inset(0% 0% 0% 100%)',
    right: 'inset(0% 100% 0% 0%)',
  }[direction]

  const tl = gsap.timeline({ scrollTrigger: trigger ? defaultTrigger(trigger, scrollTrigger) : undefined })
  tl.fromTo(targets, { clipPath: from, autoAlpha: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', duration: DURATION.cinematic, ease: EASE.silk })
  // Inner media (first child) settles from a slight zoom for depth.
  tl.fromTo(
    gsap.utils.toArray<Element>(targets).map((el) => el.firstElementChild).filter(Boolean),
    { scale },
    { scale: 1, duration: DURATION.cinematic * 1.2, ease: EASE.luxe },
    0,
  )
  return tl
}

/** Scrubbed vertical parallax. `amount` is in yPercent of the element. */
export function parallax(targets: Targets, { trigger, amount = 12 }: { trigger: Element | string; amount?: number }) {
  return gsap.fromTo(
    targets,
    { yPercent: -amount / 2 },
    {
      yPercent: amount / 2,
      ease: EASE.linear,
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  )
}

/** Thin line drawing in from one side (dividers, underlines). */
export function drawLine(targets: Targets, { trigger, origin = 'left' }: { trigger?: Element | string; origin?: 'left' | 'center' | 'right' } = {}) {
  return gsap.fromTo(
    targets,
    { scaleX: 0, transformOrigin: `${origin} center` },
    { scaleX: 1, duration: DURATION.slow, ease: EASE.silk, scrollTrigger: trigger ? defaultTrigger(trigger) : undefined },
  )
}

/** Reduced-motion / fallback path: make targets visible with no animation. */
export function showInstantly(targets: Targets) {
  return gsap.set(targets, { autoAlpha: 1, clearProps: 'transform,clipPath' })
}
