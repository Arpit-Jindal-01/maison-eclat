import { mq } from '@/lib/breakpoints'
import { useMediaQuery } from './useMediaQuery'

/** True when the user has requested reduced motion. Reacts to live changes. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery(mq.reducedMotion)
}
