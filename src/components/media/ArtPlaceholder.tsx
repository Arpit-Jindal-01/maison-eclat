import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ArtPlaceholderProps = {
  /** Asset id from docs/ASSET-MANIFEST.md, e.g. "EDIT-01". */
  assetId: string
  /** What the final photograph will show: also its accessible label. */
  label: string
  ratio?: string
  tone?: 'lavender' | 'ivory' | 'plum'
  icon?: ReactNode
  /** Short visible caption, e.g. "Atelier photography". */
  kind?: string
  className?: string
}

const tones = {
  lavender: 'bg-lavender-100 text-plum-700',
  ivory: 'bg-ivory-deep text-plum-700',
  plum: 'bg-plum-800 text-lavender-200',
} as const

/**
 * Intentional, neutral stand-in for photography that has not been produced
 * yet. No remote URLs or stock hotlinks. Replace with <ResponsiveImage> once
 * the asset in ASSET-MANIFEST.md is delivered and licensed.
 */
export function ArtPlaceholder({ assetId, label, ratio = '4/5', tone = 'lavender', icon, kind = 'Photography', className }: ArtPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      data-asset={assetId}
      style={{ aspectRatio: ratio }}
      className={cn('relative isolate flex flex-col items-center justify-center overflow-hidden', tones[tone], className)}
    >
      <div aria-hidden="true" className={cn('absolute inset-0 -z-10', tone === 'plum' ? 'stage-light-dark' : 'stage-light')} />
      <div aria-hidden="true" className="absolute inset-4 border border-current opacity-15 sm:inset-5" />
      {icon && (
        <span aria-hidden="true" className="opacity-60 [&_svg]:size-9 [&_svg]:stroke-[0.9]">
          {icon}
        </span>
      )}
      <p aria-hidden="true" className="eyebrow absolute inset-x-0 bottom-8 text-center text-[0.625rem] opacity-60">
        {kind} · {assetId}
      </p>
    </div>
  )
}
