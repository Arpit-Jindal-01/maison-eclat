import { useEffect, useState } from 'react'
import { SECTIONS } from '@/data/site'
import { cn } from '@/lib/cn'

/**
 * Wide screens only: a column of hairline ticks on the right edge, one per
 * chapter. The current chapter's tick lengthens in gold and its number and
 * name appear beside it; ticks are links. Its colour follows the tone of the
 * section beneath it. Hidden over the hero.
 */
export function SectionIndicator() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const i = SECTIONS.findIndex((s) => s.id === e.target.id)
          if (i >= 0) setCurrent(i)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const active = SECTIONS[current]
  const dark = active?.tone === 'plum' || current === 0

  return (
    <nav
      aria-label="Chapters"
      className={cn(
        'fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 transition-[opacity,color] duration-(--duration-slow) ease-settle 2xl:right-6 xl:block',
        current === 0 ? 'pointer-events-none opacity-0' : 'opacity-100',
        dark ? 'text-pearl/70' : 'text-plum-900/55',
      )}
    >
      <ol className="flex flex-col items-end gap-2.5">
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={i === current ? 'location' : undefined} tabIndex={current === 0 ? -1 : undefined} className="group flex h-3 items-center gap-3">
              <span
                className={cn(
                  'eyebrow text-[0.5625rem] whitespace-nowrap transition-[opacity,translate] duration-(--duration-base) ease-luxe',
                  'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100',
                )}
              >
                <span className="tabular-nums">{s.index}</span> · {s.label}
              </span>
              <span
                aria-hidden="true"
                className={cn('h-px w-8 origin-right transition-[scale,background-color] duration-(--duration-base) ease-luxe', i === current ? 'bg-champagne-400' : 'scale-x-50 bg-current group-hover:scale-x-75')}
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
