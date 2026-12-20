import { useState, type ImgHTMLAttributes } from 'react'
import type { Photo as PhotoAsset } from '@/data/assets'
import { cn } from '@/lib/cn'

type PhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height' | 'alt'> & {
  photo: PhotoAsset
  /** Override the registry alt (e.g. '' when a caption already describes it). */
  alt?: string
  /** CSS object-position: the focal point kept when the frame crops. */
  focus?: string
  /** Eager + high fetch priority. Only for the LCP image. */
  priority?: boolean
  /** Fill the parent box (object-cover). Default true. */
  cover?: boolean
}

/**
 * Local photography with responsive sources (640w for phones, native size
 * above), reserved dimensions and a soft fade-in once decoded so images never
 * pop. Never upscaled: the browser picks the native file at most.
 */
export function Photo({ photo, alt, focus, priority = false, cover = true, sizes = '100vw', className, style, onLoad, ...rest }: PhotoProps) {
  const [loaded, setLoaded] = useState(false)
  const srcSet = photo.width > 640 ? `${photo.small} 640w, ${photo.src} ${photo.width}w` : undefined

  return (
    <img
      ref={(img) => {
        // Cached images can finish before React attaches onLoad.
        if (!loaded && img?.complete && img.naturalWidth > 0) setLoaded(true)
      }}
      // loading/fetchPriority must precede src: the browser decides whether to fetch when src is set.
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      width={photo.width}
      height={photo.height}
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={photo.src}
      alt={alt ?? photo.alt}
      data-asset={photo.id}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      className={cn(
        'transition-[opacity,scale] duration-(--duration-cinematic) ease-luxe',
        cover && 'absolute inset-0 size-full object-cover',
        loaded ? 'opacity-100' : 'opacity-0',
        className,
      )}
      style={{ objectPosition: focus, ...style }}
      {...rest}
    />
  )
}
