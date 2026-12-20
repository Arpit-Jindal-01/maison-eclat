import { ZoomIn, ZoomOut } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Stage } from '@/components/art'
import { Photo } from '@/components/media/Photo'
import { PHOTOS, type Photo as PhotoAsset } from '@/data/assets'
import type { ProductView } from '@/data/views'
import { cn } from '@/lib/cn'

/** Never magnify past the photograph's own pixels, and only offer it when it shows real detail. */
const MAX_SCALE = 2.5
const MIN_USEFUL = 1.3

/**
 * The main photograph with magnification.
 * - Mouse: hovering magnifies around the pointer.
 * - Touch: "Magnify" turns it on; drag to move around; tap the control again to leave.
 * - Keyboard: the same control (Enter/Space), then arrow keys to move.
 * The magnified scale is capped at the image's native resolution, so the
 * pear-pendant crop (540px) is simply not magnified.
 */
function Magnifier({ photo, focus, alt, priority }: { photo: PhotoAsset; focus?: string; alt: string; priority: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const [maxScale, setMaxScale] = useState(1)
  const [hover, setHover] = useState(false)
  const [locked, setLocked] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })

  // How far can we go before showing more than the file has? (object-cover rendering)
  useEffect(() => {
    const el = frame.current
    if (!el) return
    const measure = () => {
      const cover = Math.max(el.clientWidth / photo.width, el.clientHeight / photo.height)
      setMaxScale(Math.min(MAX_SCALE, 1 / cover))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [photo])

  const canZoom = maxScale >= MIN_USEFUL
  const active = canZoom && (hover || locked)

  const follow = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }, [])

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!locked) return
    const step = 8
    const move: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    const d = move[e.key]
    if (!d) return
    e.preventDefault()
    setOrigin((o) => ({ x: Math.min(100, Math.max(0, o.x + d[0])), y: Math.min(100, Math.max(0, o.y + d[1])) }))
  }

  return (
    <div
      ref={frame}
      className={cn('absolute inset-0 overflow-hidden', active && 'cursor-zoom-out', canZoom && !active && 'cursor-zoom-in')}
      style={{ touchAction: locked ? 'none' : undefined }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
      onPointerMove={(e) => (e.pointerType === 'mouse' || locked) && follow(e)}
      onPointerDown={(e) => locked && follow(e)}
    >
      <div
        className="absolute inset-0 transition-transform duration-(--duration-slow) ease-luxe motion-reduce:transition-none"
        style={{ transform: active ? `scale(${maxScale})` : undefined, transformOrigin: `${origin.x}% ${origin.y}%` }}
      >
        <Photo photo={photo} alt={alt} focus={focus} priority={priority} sizes="(min-width: 1024px) 55vw, 100vw" />
      </div>
      {canZoom && (
        <button
          type="button"
          aria-pressed={locked}
          onClick={() => {
            setLocked((v) => !v)
            setOrigin({ x: 50, y: 50 })
          }}
          onKeyDown={onKey}
          className="eyebrow absolute right-4 bottom-4 flex items-center gap-2 rounded-pill bg-pearl/85 px-4 py-3 text-[0.625rem] text-plum-900 backdrop-blur-sm transition-colors hover:bg-pearl"
        >
          {locked ? <ZoomOut aria-hidden="true" className="size-3.5" strokeWidth={1.5} /> : <ZoomIn aria-hidden="true" className="size-3.5" strokeWidth={1.5} />}
          {locked ? 'Close magnifier' : 'Magnify'}
          {locked && <span className="sr-only">. Use the arrow keys to move around the photograph.</span>}
        </button>
      )}
    </div>
  )
}

/** Main photograph plus every other verified view of the piece. */
export function Gallery({ views, name, className }: { views: ProductView[]; name: string; className?: string }) {
  const [index, setIndex] = useState(0)
  const current = views[index] ?? views[0]
  if (!current) return null

  return (
    <div className={cn('flex flex-col gap-4 lg:flex-row-reverse lg:items-start lg:gap-6', className)}>
      <Stage tone="lavender" className="aspect-square w-full sm:aspect-[4/5] lg:aspect-auto lg:h-[min(calc(100svh-var(--spacing-header)-7rem),56rem)] lg:min-h-[32rem] lg:flex-1">
        <div key={current.image} className="fade-in absolute inset-0">
          <Magnifier photo={PHOTOS[current.image]} focus={current.focus} alt={current.label} priority={index === 0} />
        </div>
      </Stage>
      {views.length > 1 && (
        <div role="group" aria-label={`Photographs of ${name}`} className="flex gap-3 lg:w-20 lg:flex-col">
          {views.map((v, i) => (
            <button
              key={v.image}
              type="button"
              aria-pressed={i === index}
              aria-label={`Photograph ${i + 1} of ${views.length}: ${v.label}`}
              onClick={() => setIndex(i)}
              className={cn(
                'relative aspect-square w-16 shrink-0 overflow-hidden rounded-xs ring-1 ring-offset-2 ring-offset-pearl transition-shadow duration-(--duration-base) ease-luxe sm:w-20',
                i === index ? 'ring-plum-900' : 'ring-transparent hover:ring-plum-900/30',
              )}
            >
              <Photo photo={PHOTOS[v.image]} alt="" focus={v.focus} sizes="5rem" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
