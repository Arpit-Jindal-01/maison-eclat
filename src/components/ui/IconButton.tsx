import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

type IconButtonProps = ComponentPropsWithoutRef<'button'> & { label: string }

/** Square, quiet icon control with an accessible name and a generous hit area. */
export function IconButton({ label, className, children, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'relative inline-flex size-11 items-center justify-center rounded-pill transition-[background-color,color] duration-(--duration-fast) ease-settle hover:bg-plum-900/6',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
