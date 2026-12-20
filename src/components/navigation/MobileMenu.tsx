import { ArrowUpRight, Heart, X } from 'lucide-react'
import type { MouseEvent } from 'react'
import { COLLECTIONS } from '@/data/collections'
import { useRouter } from '@/app/routes'
import { MENU } from '@/data/site'
import { useScrollTo } from '@/hooks/useScrollTo'
import { useStore } from '@/state/context'
import { Stage } from '../art'
import { Photo } from '../media/Photo'
import { PHOTOS } from '@/data/assets'
import { Sheet } from '../ui/Sheet'
import { Wordmark } from './Wordmark'

/**
 * Full-screen editorial menu for < lg. Large numbered serif links, a
 * collections strip and the boutique details, rather than a shrunken
 * desktop nav. The curtain drops from the top (CSS clip-path transition).
 */
export function MobileMenu() {
  const { overlay, close, openConsult, open, wishCount } = useStore()
  const scrollTo = useScrollTo()
  const { route, navigate } = useRouter()

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    close()
    // Sections live on the home page: from a product page, go there first.
    if (route.name !== 'home') navigate(`/${href}`)
    else requestAnimationFrame(() => scrollTo(href))
  }

  return (
    <Sheet open={overlay === 'menu'} onClose={close} label="Menu" side="full" className="bg-plum-950 text-pearl">
      <div className="flex min-h-full flex-col">
        <div className="container-wide flex h-header items-center justify-between">
          <Wordmark className="text-pearl" />
          <button type="button" onClick={close} className="-mr-2 flex h-11 items-center gap-2 px-2" aria-label="Close menu">
            <span className="eyebrow hidden text-lavender-200 sm:inline">Close</span>
            <X aria-hidden="true" className="size-5" strokeWidth={1.25} />
          </button>
        </div>

        <nav aria-label="Menu" className="container-wide mt-6 sm:mt-12">
          <ol className="border-t border-line-inverse">
            {MENU.map((item, i) => (
              <li key={item.href} className="border-b border-line-inverse">
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className="group flex items-baseline gap-5 py-4 sm:gap-8 sm:py-5"
                >
                  <span className="eyebrow w-6 text-champagne-400 tabular-nums">0{i + 1}</span>
                  <span className="font-display text-[2.25rem] leading-none font-light transition-[font-style,translate] duration-(--duration-base) ease-luxe group-hover:translate-x-2 group-hover:italic sm:text-[3rem]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="container-wide mt-10">
          <p className="eyebrow text-lavender-200">The four collections</p>
          <ul className="-mx-gutter mt-5 flex snap-x scroll-px-gutter gap-3 overflow-x-auto px-gutter pb-2 [scrollbar-width:none]">
            {COLLECTIONS.map((c) => (
              <li key={c.id} className="w-32 shrink-0 snap-start sm:w-40">
                <a href="#collections" onClick={(e) => go(e, '#collections')} className="block">
                  <Stage tone={c.tone} ratio="4/5">
                    <Photo photo={PHOTOS[c.image]} alt="" focus={c.focus} sizes="10rem" />
                  </Stage>
                  <span className="mt-3 block font-display text-xl">{c.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-wide mt-auto grid gap-6 pt-12 pb-10 text-caption text-lavender-200 sm:grid-cols-2">
          <button type="button" onClick={() => open('wishlist')} className="inline-flex items-center gap-2 self-end text-pearl">
            <Heart aria-hidden="true" className="size-4" strokeWidth={1.25} /> Your wishlist
            <span className="text-lavender-200 tabular-nums">({wishCount})</span>
          </button>
          <button type="button" onClick={() => openConsult()} className="inline-flex items-center gap-2 self-end text-pearl sm:justify-self-end">
            Request a consultation <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </Sheet>
  )
}
