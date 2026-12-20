import { Check } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useStore } from '@/state/context'

/**
 * Small confirmation after add-to-bag and wishlist actions. The text is
 * announced politely to screen readers; the "View bag" shortcut appears
 * only for bag additions and only while the bag is closed.
 */
export function Notice() {
  const { notice, overlay, open } = useStore()
  const isBag = notice?.kind === 'bag'
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {notice && overlay === null && (
          <m.div
            key={notice.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-center gap-4 rounded-pill bg-plum-950 py-2.5 pr-2.5 pl-5 text-caption text-pearl shadow-lift"
          >
            <Check aria-hidden="true" className="size-3.5 text-champagne-200" strokeWidth={1.5} />
            <span>{notice.text}</span>
            {isBag && (
              <button type="button" onClick={() => open('bag')} className="eyebrow rounded-pill bg-pearl px-4 py-2 text-[0.625rem] text-plum-900 transition-colors hover:bg-champagne-100">
                View bag
              </button>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
