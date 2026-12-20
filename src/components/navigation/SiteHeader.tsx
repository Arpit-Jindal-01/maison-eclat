import { useLenis } from 'lenis/react'
import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV } from '@/data/site'
import { cn } from '@/lib/cn'
import { useStore } from '@/state/context'
import { IconButton } from '../ui/IconButton'
import { useRouter } from '@/app/routes'
import { BagIcon, WishIcon } from './BagIcon'
import { Wordmark } from './Wordmark'

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="group relative py-2 text-[0.6875rem] font-medium tracking-[0.2em] uppercase">
      {label}
      <span
        aria-hidden="true"
        className="absolute bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-(--duration-base) ease-luxe group-hover:origin-left group-hover:scale-x-100"
      />
    </a>
  )
}

/**
 * Fixed site header. Transparent over the hero, then a pearl bar with a
 * hairline once the page scrolls. Past the hero it slides away while reading
 * down and returns on the first scroll up (Lenis direction; with reduced
 * motion Lenis is off and the header simply stays). It never hides while
 * something inside it has keyboard focus. Desktop splits the navigation around a
 * centred wordmark; below lg a Menu control opens the full-screen menu.
 */
export function SiteHeader() {
  const { open, bagCount, wishCount } = useStore()
  const home = useRouter().route.name === 'home'
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)

  useLenis(({ scroll, direction }) => {
    if (scroll < window.innerHeight * 0.8) setHidden(false)
    else if (direction === 1) setHidden(true)
    else if (direction === -1) setHidden(false)
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [left, right] = [NAV.slice(0, 2), NAV.slice(2)]

  return (
    <header
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false)
      }}
      className={cn(
        'site-header fixed inset-x-0 top-0 z-50 text-plum-900 transition-[background-color,box-shadow,backdrop-filter,translate] duration-(--duration-base) ease-luxe',
        scrolled ? 'bg-pearl/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent',
        hidden && !focusWithin && '-translate-y-full',
      )}
    >
      <div className="container-wide grid h-header grid-cols-[1fr_auto_1fr] items-center">
        {/* Left: Menu (mobile/tablet) or first nav group (desktop) */}
        <div className="header-rail flex items-center">
          <button
            type="button"
            onClick={() => open('menu')}
            aria-label="Open menu"
            className="group -ml-2 flex h-11 items-center gap-3 px-2 lg:hidden"
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 bg-current transition-[width] duration-(--duration-base) ease-luxe group-hover:w-full" />
            </span>
            <span className="eyebrow hidden sm:inline">Menu</span>
          </button>
          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {left.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
        </div>

        <a href={home ? '#hero' : '/'} aria-label={home ? 'Maison Éclat, back to top' : 'Maison Éclat, home'} className="header-mark px-2">
          <Wordmark />
        </a>

        <div className="header-rail flex items-center justify-end gap-1 lg:gap-10">
          <nav aria-label="Secondary" className="hidden items-center gap-10 lg:flex">
            {right.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
          <div className="flex items-center gap-0.5 lg:-mr-2">
            <IconButton label="Search" onClick={() => open('search')}>
              <Search aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.25} />
            </IconButton>
            {/* Phones reach the wishlist from the menu: three icons would crowd 360px. */}
            <span className="hidden sm:inline-flex">
              <IconButton label={wishCount ? `Wishlist, ${wishCount} saved` : 'Wishlist, empty'} onClick={() => open('wishlist')}>
                <WishIcon count={wishCount} />
              </IconButton>
            </span>
            <IconButton label={bagCount ? `Bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}` : "Bag, empty"} onClick={() => open('bag')} className="-mr-2 lg:mr-0">
              <BagIcon count={bagCount} />
            </IconButton>
          </div>
        </div>
      </div>
    </header>
  )
}
