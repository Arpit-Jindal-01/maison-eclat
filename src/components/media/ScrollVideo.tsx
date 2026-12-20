import { useEffect, useRef, useState, type RefObject } from 'react'
import { gsap } from '@/animations/gsap'
import type { Film } from '@/data/assets'
import { cn } from '@/lib/cn'

export type ScrollVideoStatus = 'idle' | 'loading' | 'ready' | 'error'

type ScrollVideoProps = {
  film: Film
  /** Still shown when inactive (phones, reduced motion) or on error. */
  fallback: string
  fallbackAlt: string
  /** Scroll progress 0–1, written by the owning ScrollTrigger. */
  progress: RefObject<number>
  /** When false, no video is loaded at all: the fallback still is shown. */
  active: boolean
  /** Start downloading when the element is this close to the viewport. */
  preloadMargin?: string
  focus?: string
  onStatus?: (status: ScrollVideoStatus) => void
  className?: string
}

/**
 * A video whose playhead follows scroll. The section that owns it pins and
 * scrubs; this component only handles loading, metadata readiness, seeking and
 * fallbacks:
 * - lazy: the file is requested only when the section approaches;
 * - the poster covers the frame until the first seekable frame is decoded;
 * - seeks run on the GSAP ticker and are skipped while a seek is in flight,
 *   so fast scrolling never queues up decode work;
 * - on error, or when inactive, the static still is shown instead.
 * Encode with a short GOP (see scripts/optimise-assets.py) so seeks are cheap.
 */
export function ScrollVideo({ film, fallback, fallbackAlt, progress, active, preloadMargin = '150% 0px', focus, onStatus, className }: ScrollVideoProps) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [status, setStatusState] = useState<ScrollVideoStatus>('idle')
  const [src, setSrc] = useState<string>()
  const duration = useRef(film.duration)

  const setStatus = (s: ScrollVideoStatus) => {
    setStatusState(s)
    onStatus?.(s)
  }

  // Lazy source: attach only when near the viewport.
  useEffect(() => {
    const el = wrap.current
    if (!active || !el || src) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setSrc(film.mp4)
        setStatusState('loading')
        io.disconnect()
      },
      { rootMargin: preloadMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [active, src, film.mp4, preloadMargin])

  // Follow the progress ref on every tick once frames can be shown.
  useEffect(() => {
    if (!active || status !== 'ready') return
    const tick = () => {
      const v = video.current
      if (!v || v.seeking) return
      const target = Math.min(Math.max(progress.current ?? 0, 0), 1) * Math.max(duration.current - 0.05, 0)
      if (Math.abs(v.currentTime - target) > 1 / 60) v.currentTime = target
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [active, status, progress])

  const showVideo = active && status !== 'error'

  return (
    <div ref={wrap} className={cn('absolute inset-0 overflow-hidden', className)}>
      {/* Poster / fallback: visible until the video can show a frame. */}
      <img
        src={showVideo ? film.poster : fallback}
        alt={showVideo ? '' : fallbackAlt}
        aria-hidden={showVideo || undefined}
        width={film.width}
        height={film.height}
        loading="lazy"
        decoding="async"
        className={cn(
          'absolute inset-0 size-full object-cover transition-opacity duration-(--duration-base) ease-luxe',
          showVideo && status === 'ready' ? 'opacity-0' : 'opacity-100',
        )}
        style={{ objectPosition: focus }}
      />

      {showVideo && src && (
        <video
          ref={video}
          src={src}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          data-asset={film.id}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration
            if (Number.isFinite(d) && d > 0) duration.current = d
          }}
          // First frame decoded at the current position: safe to start seeking.
          onLoadedData={() => setStatus('ready')}
          onError={() => setStatus('error')}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: focus }}
        />
      )}
    </div>
  )
}
