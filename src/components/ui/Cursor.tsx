import { useRef } from 'react'
import { DURATION, EASE, gsap, useGSAP } from '@/animations'

const QUERY = '(pointer: fine) and (hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)'

/**
 * Desktop-only cursor treatment (fine pointer, motion allowed). The native
 * cursor stays; a fine ring trails it, tightens over links and buttons, and
 * becomes a labelled disc over elements marked `data-cursor="View"`.
 * Pill buttons marked `data-magnetic` lean towards the pointer. Touch
 * devices, keyboards and reduced motion are untouched.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const disc = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(QUERY, () => {
      const r = ring.current
      const d = disc.current
      if (!r || !d) return
      const root = document.documentElement
      root.classList.add('has-cursor')
      const rx = gsap.quickTo(r, 'x', { duration: 0.45, ease: EASE.settle })
      const ry = gsap.quickTo(r, 'y', { duration: 0.45, ease: EASE.settle })
      const dx = gsap.quickTo(d, 'x', { duration: 0.3, ease: EASE.settle })
      const dy = gsap.quickTo(d, 'y', { duration: 0.3, ease: EASE.settle })
      const magnets = new WeakMap<HTMLElement, { x: (v: number) => void; y: (v: number) => void }>()
      let mode: 'idle' | 'link' | 'view' | 'hidden' = 'hidden'
      let magnet: HTMLElement | null = null

      const setMode = (next: typeof mode, text = '') => {
        if (next === mode) return
        mode = next
        if (label.current && text) label.current.textContent = text
        gsap.to(r, { autoAlpha: next === 'hidden' || next === 'view' ? 0 : 1, scale: next === 'link' ? 1.6 : 1, duration: DURATION.fast, ease: EASE.settle, overwrite: 'auto' })
        gsap.to(d, { autoAlpha: next === 'view' ? 1 : 0, scale: next === 'view' ? 1 : 0.4, duration: DURATION.fast * 1.5, ease: EASE.luxe, overwrite: 'auto' })
      }

      const release = () => {
        if (!magnet) return
        gsap.to(magnet, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' })
        magnet = null
      }

      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        rx(e.clientX)
        ry(e.clientY)
        dx(e.clientX)
        dy(e.clientY)
        const el = e.target instanceof Element ? e.target : null
        // Dialogs live in the top layer, above this overlay: step aside.
        if (document.querySelector('dialog[open]')) {
          release()
          setMode('hidden')
          return
        }
        const view = el?.closest<HTMLElement>('[data-cursor]')
        if (view) setMode('view', view.dataset.cursor)
        else if (el?.closest('a, button, [role="radio"], input, label')) setMode('link')
        else setMode('idle')

        const m = el?.closest<HTMLElement>('[data-magnetic]') ?? null
        if (m !== magnet) release()
        if (m) {
          magnet = m
          let q = magnets.get(m)
          if (!q) {
            q = { x: gsap.quickTo(m, 'x', { duration: 0.4, ease: EASE.settle }), y: gsap.quickTo(m, 'y', { duration: 0.4, ease: EASE.settle }) }
            magnets.set(m, q)
          }
          const b = m.getBoundingClientRect()
          q.x((e.clientX - (b.left + b.width / 2)) * 0.28)
          q.y((e.clientY - (b.top + b.height / 2)) * 0.36)
        }
      }
      const leave = () => {
        release()
        setMode('hidden')
      }
      // Clicking a marked photo opens a dialog: hide at once rather than on the next move.
      const down = () => setMode('hidden')
      window.addEventListener('pointerdown', down, { passive: true })
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerleave', leave)
      window.addEventListener('blur', leave)
      return () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerdown', down)
        document.removeEventListener('pointerleave', leave)
        window.removeEventListener('blur', leave)
        root.classList.remove('has-cursor')
        release()
      }
    })
    // mm was created inside this useGSAP context, which reverts it on unmount.
  })

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      <div ref={ring} className="invisible absolute top-0 left-0 -mt-4 -ml-4 size-8 rounded-pill border border-pearl opacity-0 mix-blend-difference" />
      <div ref={disc} className="invisible absolute top-0 left-0 -mt-11 -ml-11 grid size-22 place-items-center rounded-pill bg-plum-950/85 opacity-0 backdrop-blur-sm">
        <span ref={label} className="eyebrow text-[0.625rem] text-pearl">
          View
        </span>
      </div>
    </div>
  )
}
