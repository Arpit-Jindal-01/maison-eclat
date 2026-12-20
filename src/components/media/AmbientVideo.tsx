import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Film, Photo as PhotoAsset } from '@/data/assets'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { mq, type Breakpoint } from '@/lib/breakpoints'
import { cn } from '@/lib/cn'
import { Photo } from './Photo'

type AmbientVideoProps = {
  film: Film
  /**
   * Art-directed still shown instead of the video on small screens, for
   * reduced motion, Save-Data and playback errors. Defaults to the film poster.
   */
  still?: PhotoAsset
  /** Below this breakpoint the still replaces the video. Omit to play everywhere. */
  stillBelow?: Breakpoint
  focus?: string
  stillFocus?: string
  /** Hero only: load the poster/still eagerly. */
  priority?: boolean
  /** Show the pause/play control (WCAG 2.2.2). Default true. */
  controls?: boolean
  controlsClassName?: string
  className?: string
}

const saveData = () =>
  typeof navigator !== 'undefined' && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

/**
 * Muted, looping background film. Plays only while on screen, fades in over
 * its poster once frames are actually rendering, and falls back to a still for
 * phones, reduced motion, Save-Data and errors. A visible control lets anyone
 * pause it.
 */
export function AmbientVideo({ film, still, stillBelow, focus, stillFocus, priority = false, controls = true, controlsClassName, className }: AmbientVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useMediaQuery(mq.reducedMotion)
  const small = useMediaQuery(stillBelow ? mq.down(stillBelow) : 'not all')
  const [failed, setFailed] = useState(false)
  const [started, setStarted] = useState(false)
  const [paused, setPaused] = useState(false)
  // Sources are attached only when the film is within a screen of the viewport.
  const [near, setNear] = useState(priority)
  const useStill = reduced || small || failed || saveData()
  // AbortError just means pause() interrupted play(); anything else (autoplay blocked) → still.
  const onPlayError = (e: unknown) => {
    if (!(e instanceof DOMException && e.name === 'AbortError')) setFailed(true)
  }

  useEffect(() => {
    const v = ref.current
    if (!v || near || useStill) return
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setNear(true), { rootMargin: '100% 0px' })
    io.observe(v)
    return () => io.disconnect()
  }, [near, useStill])

  // Play only while visible; respect the user's pause.
  useEffect(() => {
    const v = ref.current
    if (!v || useStill || !near) return
    v.load()
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !paused) v.play().catch(onPlayError)
        else v.pause()
      },
      { threshold: 0.15 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [useStill, paused, near])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      setPaused(false)
      v.play().catch(onPlayError)
    } else {
      setPaused(true)
      v.pause()
    }
  }

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)}>
      {useStill && still ? (
        <Photo photo={still} focus={stillFocus ?? focus} priority={priority} />
      ) : (
        <img
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          width={film.width}
          height={film.height}
          src={film.poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: focus }}
        />
      )}

      {!useStill && (
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload={priority ? 'auto' : 'none'}
          aria-hidden="true"
          tabIndex={-1}
          data-asset={film.id}
          onPlaying={() => setStarted(true)}
          onError={() => setFailed(true)}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-(--duration-cinematic) ease-luxe',
            started ? 'opacity-100' : 'opacity-0',
          )}
          style={{ objectPosition: focus }}
        >
          {near && film.webm && <source src={film.webm} type="video/webm" />}
          {near && <source src={film.mp4} type="video/mp4" />}
        </video>
      )}

      {controls && !useStill && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? `Play film: ${film.label}` : `Pause film: ${film.label}`}
          className={cn(
            'absolute z-10 grid size-10 place-items-center rounded-pill border border-current/30 backdrop-blur-sm transition-colors hover:border-current/70',
            controlsClassName ?? 'right-4 bottom-4 text-pearl',
          )}
        >
          {paused ? <Play aria-hidden="true" className="ml-0.5 size-3.5 fill-current" strokeWidth={1} /> : <Pause aria-hidden="true" className="size-3.5 fill-current" strokeWidth={1} />}
        </button>
      )}
    </div>
  )
}
