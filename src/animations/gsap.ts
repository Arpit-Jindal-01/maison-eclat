/**
 * The ONLY place GSAP plugins are registered. Import gsap, ScrollTrigger and
 * useGSAP from '@/animations/gsap' everywhere else so registration and
 * defaults are guaranteed to run first.
 */
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DURATION, EASE } from './tokens'

gsap.registerPlugin(ScrollTrigger, useGSAP)
// Elements that are conditionally rendered (e.g. the diamond meter) can be briefly absent while
// matchMedia rebuilds a scene after a live preference change; warn about that only in development.
gsap.config({ nullTargetWarn: import.meta.env.DEV })

gsap.defaults({ ease: EASE.luxe, duration: DURATION.base })

ScrollTrigger.config({
  // Avoid full refreshes when mobile browser chrome shows/hides.
  ignoreMobileResize: true,
})

export { gsap, ScrollTrigger, useGSAP }
