import { type LenisRef, ReactLenis, useLenis } from 'lenis/react'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { mq } from '@/lib/breakpoints'
import { gsap, ScrollTrigger } from '../gsap'

/**
 * The single smooth-scroll system for the site.
 *
 * - Lenis is driven by GSAP's ticker (autoRaf: false) so there is exactly one
 *   frame loop; ScrollTrigger is updated on every Lenis scroll event.
 * - With prefers-reduced-motion at load, Lenis is not mounted at all: native
 *   scroll remains and ScrollTrigger keeps working against it.
 * - Never add another smooth-scroll library, CSS scroll-behavior: smooth, or
 *   a second Lenis instance.
 */
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)
  return null
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  // Decided once per page load. Switching the OS setting mid-visit must not
  // swap this wrapper (that would remount every section while GSAP's
  // matchMedia is rebuilding them); GSAP and CSS still react live.
  const [reduced] = useState(() => window.matchMedia(mq.reducedMotion).matches)
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    if (reduced) return
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(update)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [reduced])

  // Web fonts change layout height; recompute trigger positions once loaded.
  useEffect(() => {
    void document.fonts.ready.then(() => ScrollTrigger.refresh())
    // And once every eager image and the posters have arrived.
    const onLoad = () => ScrollTrigger.refresh()
    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad, { once: true })
    return () => window.removeEventListener('load', onLoad)
  }, [])

  if (reduced) return <>{children}</>

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.085, wheelMultiplier: 0.9, anchors: true }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}
