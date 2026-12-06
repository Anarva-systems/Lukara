import { MARK, WORDMARK } from './logoPaths'

type Props = { className?: string; title?: string }

/** The Lukara wordmark. Colour comes from `currentColor`, so it works on any background. */
export function Logo({ className, title = 'Lukara' }: Props) {
  return (
    <svg viewBox={WORDMARK.viewBox} className={className} role="img" aria-label={title} fill="currentColor" fillRule="evenodd">
      <path d={WORDMARK.d} />
    </svg>
  )
}

/** The leaf-and-hat mark on its own. */
export function LogoMark({ className }: Props) {
  return (
    <svg viewBox={MARK.viewBox} className={className} aria-hidden="true" fill="currentColor" fillRule="evenodd">
      <path d={MARK.d} />
    </svg>
  )
}
