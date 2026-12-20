import { METAL_LABEL } from '@/data/products'
import type { MetalTone, Product } from '@/data/types'
import { cn } from '@/lib/cn'

const SWATCH: Record<MetalTone, string> = {
  yellow: 'bg-[linear-gradient(135deg,#f3dfb4,#b48a4a)]',
  rose: 'bg-[linear-gradient(135deg,#f3d0c0,#b67b65)]',
  white: 'bg-[linear-gradient(135deg,#ffffff,#a6a5b4)]',
}

/** Radio group of metal swatches (arrow keys move between them, as for native radios). */
export function MetalSwatches({ product: p, value, onChange, offset = 'ring-offset-lavender-50' }: { product: Product; value: MetalTone; onChange: (m: MetalTone) => void; offset?: string }) {
  const move = (dir: 1 | -1) => {
    const i = p.metals.indexOf(value)
    const next = p.metals[(i + dir + p.metals.length) % p.metals.length]
    if (next) onChange(next)
  }
  return (
    <div
      role="radiogroup"
      aria-label={`Metal for ${p.name}`}
      className="flex items-center gap-1"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') move(1)
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') move(-1)
        else return
        e.preventDefault()
        requestAnimationFrame(() => (e.currentTarget.querySelector<HTMLElement>('[aria-checked="true"]') ?? null)?.focus())
      }}
    >
      {p.metals.map((m) => (
        <button
          key={m}
          type="button"
          role="radio"
          aria-checked={value === m}
          tabIndex={value === m ? 0 : -1}
          aria-label={METAL_LABEL[m]}
          title={METAL_LABEL[m]}
          onClick={() => onChange(m)}
          className="group/sw grid size-7 place-items-center rounded-pill"
        >
          <span className={cn('size-3.5 rounded-pill ring-1 ring-offset-2 transition-[box-shadow,scale] duration-(--duration-fast) group-hover/sw:scale-110', offset, SWATCH[m], value === m ? 'ring-plum-900' : 'ring-transparent')} />
        </button>
      ))}
    </div>
  )
}
