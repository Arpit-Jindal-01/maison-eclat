import { useLenis } from 'lenis/react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { ScrollTrigger } from '@/animations/gsap'
import { mq } from '@/lib/breakpoints'
import { parse, RouterContext, type Route } from './routes'

/**
 * A deliberately tiny History-API router (no dependency): two kinds of page.
 *
 *   /                 the house (one long scroll of sections, `#anchors` inside)
 *   /piece/:id        a product page
 *
 * Same-site links are intercepted in the capture phase, before Lenis' anchor
 * handler, so `href="#collections"` keeps working from a product page (it goes
 * home, then scrolls). Back/forward restore the scroll position each entry was
 * left at. Page changes use the View Transitions API where the browser has it
 * and motion is allowed; elsewhere they are instant. The host must serve
 * index.html for unknown paths (Vite does; see public/_redirects).
 */
type Pending = { scrollY: number } | { hash: string } | { top: true }

function withTransition(update: () => void) {
  const start = (document as Document & { startViewTransition?: (cb: () => void) => unknown }).startViewTransition
  if (!start || window.matchMedia(mq.reducedMotion).matches) {
    update()
    return
  }
  start.call(document, () => flushSync(update))
}

export function Router({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parse(window.location.pathname))
  const pending = useRef<Pending | null>(null)
  const lenis = useLenis()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  const jump = useCallback(
    (y: number | HTMLElement) => {
      if (lenis) {
        // Lenis caches the scroll limit: the new page has a different height.
        lenis.resize()
        lenis.scrollTo(y, { immediate: true, force: true })
      }
      else if (typeof y === 'number') window.scrollTo(0, y)
      else y.scrollIntoView({ block: 'start' })
    },
    [lenis],
  )

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.href)
    const next = parse(url.pathname)
    if (url.pathname === window.location.pathname) {
      // Same page: only a hash change, which Lenis/the browser already handle.
      if (url.hash) document.querySelector(url.hash)?.scrollIntoView({ block: 'start' })
      return
    }
    // Remember where this entry was left, for Back.
    history.replaceState({ ...(history.state as object), scrollY: window.scrollY }, '')
    history.pushState({ scrollY: 0 }, '', url.pathname + url.search + url.hash)
    pending.current = url.hash ? { hash: url.hash } : { top: true }
    withTransition(() => setRoute(next))
  }, [])

  // Back / forward.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const y = (e.state as { scrollY?: number } | null)?.scrollY
      pending.current = typeof y === 'number' ? { scrollY: y } : window.location.hash ? { hash: window.location.hash } : { top: true }
      withTransition(() => setRoute(parse(window.location.pathname)))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // After the new page has rendered: recompute scroll triggers, then put the scroll where it belongs.
  useLayoutEffect(() => {
    const p = pending.current
    if (!p) return
    pending.current = null
    ScrollTrigger.refresh()
    if ('top' in p) jump(0)
    else if ('scrollY' in p) {
      jump(p.scrollY)
      // Lazy images above may still change the height: settle once more when they have.
      window.setTimeout(() => {
        ScrollTrigger.refresh()
        jump(p.scrollY)
      }, 120)
    } else {
      const el = document.querySelector<HTMLElement>(p.hash)
      if (!el) return
      jump(el)
      window.setTimeout(() => {
        ScrollTrigger.refresh()
        jump(el)
      }, 120)
    }
  }, [route, jump])

  // Intercept same-site link clicks.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || a.target || a.hasAttribute('download')) return
      const href = a.getAttribute('href')
      if (!href) return
      const url = new URL(href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname === window.location.pathname) {
        // An in-page anchor: Lenis handles it, unless the section lives on the home page and we are elsewhere.
        const id = url.hash.slice(1)
        if (!id || document.getElementById(id) || window.location.pathname === '/') return
        e.preventDefault()
        e.stopPropagation()
        navigate(`/${url.hash}`)
        return
      }
      e.preventDefault()
      e.stopPropagation()
      navigate(url.pathname + url.hash)
    }
    window.addEventListener('click', onClick, { capture: true })
    return () => window.removeEventListener('click', onClick, { capture: true })
  }, [navigate])

  const value = useMemo(() => ({ route, navigate }), [route, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}
