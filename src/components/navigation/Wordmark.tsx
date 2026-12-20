import { cn } from '@/lib/cn'

/** Typographic wordmark. Tracking widens slightly with viewport. */
export function Wordmark({ className, as: Tag = 'span' }: { className?: string; as?: 'span' | 'p' }) {
  return (
    <Tag className={cn('font-display text-[1.0625rem] font-normal tracking-[0.32em] whitespace-nowrap sm:text-[1.25rem] sm:tracking-[0.38em]', className)}>
      MAISON <span className="text-champagne-600">É</span>CLAT
    </Tag>
  )
}
