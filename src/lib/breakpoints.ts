/**
 * JS mirror of the CSS breakpoints in src/styles/tokens.css.
 * Use with gsap.matchMedia() / useMediaQuery so JS and CSS agree.
 */
export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  '3xl': 1920,
} as const

export type Breakpoint = keyof typeof BREAKPOINTS

export const mq = {
  up: (bp: Breakpoint) => `(min-width: ${BREAKPOINTS[bp]}px)`,
  down: (bp: Breakpoint) => `(max-width: ${BREAKPOINTS[bp] - 0.02}px)`,
  reducedMotion: '(prefers-reduced-motion: reduce)',
  motionOK: '(prefers-reduced-motion: no-preference)',
  finePointer: '(hover: hover) and (pointer: fine)',
} as const
