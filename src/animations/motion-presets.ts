/**
 * Motion (motion/react) presets for UI-state transitions: menus, drawers,
 * hover cards, quick-view, cart toasts. Scroll choreography belongs to GSAP.
 * Reduced motion is enforced globally by <MotionConfig reducedMotion="user">.
 */
import type { Transition, Variants } from 'motion/react'
import { BEZIER, DURATION, STAGGER } from './tokens'

export const transition = {
  base: { duration: DURATION.base, ease: BEZIER.luxe },
  fast: { duration: DURATION.fast, ease: BEZIER.settle },
  silk: { duration: DURATION.slow, ease: BEZIER.silk },
  /** Physical but restrained; use for cursor followers / magnetic UI. */
  spring: { type: 'spring', stiffness: 260, damping: 30, mass: 0.8 },
} satisfies Record<string, Transition>

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transition.base },
  exit: { opacity: 0, y: -8, transition: transition.fast },
}

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition.base },
  exit: { opacity: 0, transition: transition.fast },
}

export const staggerChildren = (stagger: number = STAGGER.base, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
})

/** Side drawer (cart, menu). */
export const drawer: Variants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: transition.silk },
  exit: { x: '100%', transition: { ...transition.silk, duration: DURATION.base } },
}
