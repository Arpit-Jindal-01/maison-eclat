import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

type EyebrowProps = ComponentPropsWithoutRef<'p'> & {
  /** Optional index such as "04" rendered before the label. */
  index?: string
  tone?: 'ink' | 'inverse' | 'gold'
}

const tones = {
  ink: 'text-ink-muted',
  inverse: 'text-lavender-200',
  gold: 'text-champagne-600',
} as const

/** Small uppercase tracked label that introduces a section or block. */
export function Eyebrow({ index, tone = 'ink', className, children, ...rest }: EyebrowProps) {
  return (
    <p className={cn('eyebrow flex items-center gap-4', tones[tone], className)} {...rest}>
      {index && <span className="tabular-nums">{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  )
}
