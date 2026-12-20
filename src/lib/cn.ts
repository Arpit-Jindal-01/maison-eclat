/** Join class names, skipping falsy values. Deliberately tiny: no clsx/twMerge. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
