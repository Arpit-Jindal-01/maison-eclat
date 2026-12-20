import { LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { SmoothScroll } from '@/animations'
import { ScrollProgress, SkipLink } from '@/components'
import { Cursor } from '@/components/ui/Cursor'
import { SectionIndicator, SiteHeader } from '@/components/navigation'
import { HomePage } from '@/pages/home/HomePage'
import { NotFound } from '@/pages/NotFound'
import { BrandIntro, NewsletterFooter } from '@/sections'
import { StoreProvider } from '@/state/store'
import { Router } from './router'
import { useRouter } from './routes'

const loadMotion = () => import('@/animations/motion-features').then((r) => r.default)
// Not needed for first paint: split out of the initial chunk.
const ProductPage = lazy(() => import('@/pages/product/ProductPage'))
const MobileMenu = lazy(() => import('@/components/navigation/MobileMenu').then((r) => ({ default: r.MobileMenu })))
const SearchSheet = lazy(() => import('@/components/navigation/SearchSheet').then((r) => ({ default: r.SearchSheet })))
const BagSheet = lazy(() => import('@/components/navigation/BagSheet').then((r) => ({ default: r.BagSheet })))
const WishlistSheet = lazy(() => import('@/components/navigation/WishlistSheet').then((r) => ({ default: r.WishlistSheet })))
const ConsultationSheet = lazy(() => import('@/components/navigation/ConsultationSheet').then((r) => ({ default: r.ConsultationSheet })))
const QuickView = lazy(() => import('@/components/navigation/QuickView').then((r) => ({ default: r.QuickView })))
const Notice = lazy(() => import('@/components/navigation/Notice').then((r) => ({ default: r.Notice })))

/** Shown while a product page's chunk loads: a quiet champagne line, no spinner. */
function RouteLoading() {
  return (
    <main id="main" className="route-loading relative min-h-svh bg-pearl pt-header" aria-busy="true">
      <p className="sr-only">Loading</p>
    </main>
  )
}

function Pages() {
  const { route } = useRouter()
  if (route.name === 'product')
    return (
      <Suspense fallback={<RouteLoading />}>
        <ProductPage key={route.productId} productId={route.productId} />
      </Suspense>
    )
  if (route.name === 'missing') return <NotFound />
  return (
    <>
      <SectionIndicator />
      <HomePage />
    </>
  )
}

export function App() {
  return (
    <LazyMotion features={loadMotion} strict>
      <MotionConfig reducedMotion="user">
        <StoreProvider>
          <SmoothScroll>
            <Router>
              <BrandIntro />
              <SkipLink />
              <ScrollProgress />
              <Cursor />
              <SiteHeader />
              <Pages />
              <NewsletterFooter />
              <Suspense fallback={null}>
                <MobileMenu />
                <SearchSheet />
                <BagSheet />
                <WishlistSheet />
                <ConsultationSheet />
                <QuickView />
                <Notice />
              </Suspense>
            </Router>
          </SmoothScroll>
        </StoreProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
