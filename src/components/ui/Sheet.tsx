import { useLenis } from 'lenis/react'
import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SheetProps = {
  open: boolean
  onClose: () => void
  /** Accessible name of the dialog. */
  label: string
  side: 'right' | 'top' | 'full' | 'center'
  className?: string
  children: ReactNode
}

/**
 * Modal panel built on the native <dialog>: focus containment, Escape to
 * close, inert background and focus return come from the platform. Entry and
 * exit are pure CSS transitions (see styles/components.css). Page scroll is
 * paused through Lenis while open.
 */
export function Sheet({ open, onClose, label, side, className, children }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const lenis = useLenis()
  // Latest `open`, read by the native close event below.
  const openRef = useRef(open)
  useEffect(() => {
    openRef.current = open
  }, [open])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    const root = document.documentElement
    if (open) {
      lenis?.stop()
      root.style.overflow = 'hidden'
    } else {
      lenis?.start()
      root.style.overflow = ''
    }
  }, [open, lenis])

  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget) return
    const r = e.currentTarget.getBoundingClientRect()
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    if (!inside) onClose()
  }

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={cn('sheet', `sheet--${side}`, className)}
      // Only report closes the platform made (Escape). When we close it because
      // another overlay is opening, calling onClose would cancel that overlay.
      onClose={() => openRef.current && onClose()}
      onClick={onBackdrop}
      data-lenis-prevent
    >
      {children}
    </dialog>
  )
}
