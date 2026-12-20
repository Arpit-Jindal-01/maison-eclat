import type { ComponentPropsWithoutRef } from 'react'
import type { StageTone } from '@/data/types'
import { cn } from '@/lib/cn'

const tones: Record<StageTone, string> = {
  pearl: 'bg-pearl',
  ivory: 'bg-ivory',
  'ivory-deep': 'bg-ivory-deep',
  lavender: 'bg-lavender-100',
  'lavender-deep': 'bg-lavender-200',
  champagne: 'bg-champagne-100',
  plum: 'bg-plum-900',
}

type StageProps = ComponentPropsWithoutRef<'div'> & {
  tone?: StageTone
  ratio?: string
  /** Soft studio key light from the upper left. */
  lit?: boolean
}

/**
 * The consistent "photography treatment" surface: flat brand tone, one soft
 * key light, crisp edges. Every product/collection image sits on a Stage.
 */
export function Stage({ tone = 'lavender', ratio, lit = true, className, style, children, ...rest }: StageProps) {
  return (
    <div
      className={cn('relative isolate overflow-hidden', tones[tone], className)}
      style={{ aspectRatio: ratio, ...style }}
      {...rest}
    >
      {lit && (
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0 -z-10', tone === 'plum' ? 'stage-light-dark' : 'stage-light')}
        />
      )}
      {children}
    </div>
  )
}
