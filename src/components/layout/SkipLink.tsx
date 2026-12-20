/** First focusable element: jumps keyboard users past the header. */
export function SkipLink({ target = '#main' }: { target?: string }) {
  return (
    <a
      href={target}
      className="eyebrow fixed top-4 left-4 z-100 -translate-y-24 rounded-pill bg-plum-900 px-5 py-3 text-pearl focus:translate-y-0"
    >
      Skip to content
    </a>
  )
}
