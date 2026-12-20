import type { ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'pearl' | 'ivory' | 'lavender' | 'plum'

const tones: Record<Tone, string> = {
  pearl: 'bg-pearl text-ink',
  ivory: 'bg-ivory text-ink',
  lavender: 'bg-lavender-50 text-ink',
  plum: 'bg-plum-950 text-ink-inverse',
}

type SectionProps = ComponentPropsWithRef<'section'> & {
  /** Anchor id; also used to build aria-labelledby (`${id}-title`). */
  id: string
  tone?: Tone
  /** Set false for full-bleed/pinned sections that manage their own spacing. */
  padded?: boolean
}

/**
 * Every top-level page section uses this. It provides the anchor, tone,
 * vertical rhythm and an accessible name via `${id}-title`.
 */
export function Section({ id, tone = 'pearl', padded = true, className, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-tone={tone}
      className={cn('relative isolate', tones[tone], padded && 'py-section', className)}
      {...rest}
    />
  )
}
