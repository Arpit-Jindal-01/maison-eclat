import { createContext, useContext } from 'react'
import { getProduct } from '@/data/products'

/** Routes and the router context (the <Router> provider itself is in router.tsx). */
export type Route = { name: 'home' } | { name: 'product'; productId: string } | { name: 'missing'; path: string }

export const productPath = (id: string) => `/piece/${id}`

export function parse(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return { name: 'home' }
  const m = /^\/piece\/([a-z0-9-]+)$/.exec(path)
  if (m?.[1] && getProduct(m[1])) return { name: 'product', productId: m[1] }
  return { name: 'missing', path }
}

export type Nav = { route: Route; navigate: (to: string) => void }
export const RouterContext = createContext<Nav | null>(null)

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) throw new Error('useRouter must be used inside <Router>')
  return ctx
}

