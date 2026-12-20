import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Button, Container } from '@/components'

/** Any unknown address (including a piece that no longer exists). */
export function NotFound() {
  useEffect(() => {
    const previous = document.title
    document.title = 'Not found · Maison Éclat'
    return () => {
      document.title = previous
    }
  }, [])
  return (
    <main id="main" tabIndex={-1} className="flex min-h-svh items-center bg-pearl pt-header outline-none">
      <Container className="py-section-sm">
        <p className="eyebrow text-champagne-600">Not found</p>
        <h1 className="mt-6 font-display text-display-lg font-light">
          This page has <em className="font-normal italic text-plum-700">slipped away</em>.
        </h1>
        <p className="mt-6 max-w-md text-ink-muted">The address may be mistyped, or the piece is no longer presented here.</p>
        <Button href="/#pieces" className="mt-10" icon={<ArrowRight className="size-4" strokeWidth={1.25} />}>
          See the pieces
        </Button>
      </Container>
    </main>
  )
}
