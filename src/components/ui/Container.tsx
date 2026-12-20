import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { cn } from '@/lib/cn'

type ContainerProps<T extends ElementType> = {
  as?: T
  width?: 'content' | 'wide'
} & Omit<ComponentPropsWithoutRef<T>, 'as'>

/** Horizontal layout boundary with fluid gutters. */
export function Container<T extends ElementType = 'div'>({ as, width = 'content', className, ...rest }: ContainerProps<T>) {
  const Tag: ElementType = as ?? 'div'
  return <Tag className={cn(width === 'wide' ? 'container-wide' : 'container-luxe', className)} {...rest} />
}
