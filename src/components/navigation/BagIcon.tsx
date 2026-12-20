import type React from 'react'
import { Heart, ShoppingBag } from 'lucide-react'

/** Bag glyph with a count that pops (CSS, keyed remount) when it changes. */
export function BagIcon({ count }: { count: number }) {
  return <CountIcon count={count} icon={<ShoppingBag aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.25} />} />
}

/** Wishlist glyph: filled once something is saved, with the same count. */
export function WishIcon({ count }: { count: number }) {
  return <CountIcon count={count} icon={<Heart aria-hidden="true" className={count ? 'size-[1.1rem] fill-plum-900/90' : 'size-[1.1rem]'} strokeWidth={1.25} />} />
}

function CountIcon({ count, icon }: { count: number; icon: React.ReactNode }) {
  return (
    <span className="relative inline-flex">
      {icon}
      {count > 0 && (
        <span
          key={count}
          aria-hidden="true"
          className="pop absolute -top-1.5 -right-2 grid size-4 place-items-center rounded-pill bg-plum-900 text-[0.5625rem] font-semibold text-pearl tabular-nums"
        >
          {count}
        </span>
      )}
    </span>
  )
}
