/**
 * Motion tokens shared by GSAP and Motion. Mirrors the --ease-* and
 * --duration-* variables in src/styles/tokens.css. Never hard-code
 * easing or durations in components; import from here.
 */

/** Durations in seconds (GSAP and Motion both use seconds). */
export const DURATION = {
  fast: 0.24,
  base: 0.6,
  slow: 1.1,
  cinematic: 1.8,
} as const

/** GSAP ease strings. */
export const EASE = {
  luxe: 'expo.out', // reveals, entrances
  silk: 'power3.inOut', // masks, curtains, large moves
  settle: 'power2.out', // hovers, small UI
  linear: 'none', // scrubbed scroll timelines
} as const

/** Cubic-bezier equivalents for Motion and CSS. */
export const BEZIER = {
  luxe: [0.16, 1, 0.3, 1],
  silk: [0.65, 0, 0.35, 1],
  settle: [0.33, 1, 0.68, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>

export const STAGGER = {
  tight: 0.04, // characters
  base: 0.08, // lines, words
  loose: 0.14, // cards, images
} as const

/** Standard reveal travel distance (px). Small: luxury moves quietly. */
export const DISTANCE = {
  sm: 16,
  base: 32,
  lg: 64,
} as const
