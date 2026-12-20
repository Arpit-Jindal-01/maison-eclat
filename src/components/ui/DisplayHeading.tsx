import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

type Level = 'h1' | 'h2' | 'h3'
type Size = '2xl' | 'xl' | 'lg' | 'md' | 'sm'

const sizes: Record<Size, string> = {
  '2xl': 'text-display-2xl',
  xl: 'text-display-xl',
  lg: 'text-display-lg',
  md: 'text-display-md',
  sm: 'text-display-sm',
}

type DisplayHeadingProps = ComponentPropsWithoutRef<'h2'> & {
  as?: Level
  size?: Size
}

/**
 * Serif display heading. Semantic level (`as`) and visual size are decoupled
 * so the document outline stays correct regardless of art direction.
 * Wrap emphasis in <em> for the italic Cormorant accent.
 */
export function DisplayHeading({ as: Tag = 'h2', size = 'lg', className, ...rest }: DisplayHeadingProps) {
  return <Tag className={cn('font-display font-light [&_em]:font-normal [&_em]:italic', sizes[size], className)} {...rest} />
}
