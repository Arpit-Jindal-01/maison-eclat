import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'outline' | 'inverse' | 'light' | 'link' | 'link-inverse'

const base =
  'group relative inline-flex shrink-0 items-center whitespace-nowrap justify-center gap-3 font-sans text-[0.75rem] font-medium uppercase tracking-wide-sm ' +
  'transition-[color,background-color,border-color] duration-(--duration-base) ease-luxe disabled:pointer-events-none disabled:opacity-40'

const variants: Record<Variant, string> = {
  primary: 'h-13 px-8 rounded-pill bg-plum-900 text-pearl hover:bg-plum-700',
  outline: 'h-13 px-8 rounded-pill border border-plum-900/25 text-plum-900 hover:border-plum-900 hover:bg-plum-900 hover:text-pearl',
  inverse: 'h-13 px-8 rounded-pill border border-pearl/30 text-pearl hover:bg-pearl hover:text-plum-900',
  /** Solid pearl, for use over photography and film. */
  light: 'h-13 px-8 rounded-pill bg-pearl text-plum-900 hover:bg-champagne-100',
  link: 'h-auto px-0 text-plum-900',
  'link-inverse': 'h-auto px-0 text-pearl',
}

type CommonProps = { variant?: Variant; icon?: ReactNode; className?: string; children: ReactNode }

type ButtonAsButton = CommonProps & Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps> & { href?: undefined }
type ButtonAsLink = CommonProps & Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps> & { href: string }

/**
 * Brand button. Renders <a> when `href` is set, otherwise <button>.
 * The `link` variant draws a hairline underline on hover.
 */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = 'primary', icon, className, children } = props
  const classes = cn(base, variants[variant], className)
  /** Pill buttons lean towards the pointer on desktop (see Cursor). */
  const magnetic = variant === 'link' || variant === 'link-inverse' ? undefined : ''
  const content = (
    <>
      <span className="relative">
        {children}
        {(variant === 'link' || variant === 'link-inverse') && (
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-(--duration-base) ease-luxe group-hover:origin-left group-hover:scale-x-100"
          />
        )}
      </span>
      {icon && (
        <span aria-hidden="true" className="transition-transform duration-(--duration-base) ease-luxe group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  )

  if (props.href !== undefined) {
    const { variant: _v, icon: _i, className: _c, children: _ch, ...rest } = props
    return (
      <a className={classes} data-magnetic={magnetic} {...rest}>
        {content}
      </a>
    )
  }
  const { variant: _v, icon: _i, className: _c, children: _ch, type = 'button', ...rest } = props
  return (
    <button type={type} className={classes} data-magnetic={magnetic} {...rest}>
      {content}
    </button>
  )
}
