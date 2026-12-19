import { MARK, WORD } from './logoPaths'

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={MARK.vb} className={className} fill="currentColor" aria-hidden="true">
      <path d={MARK.d} fillRule="evenodd" />
    </svg>
  )
}

export function LogoWord({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={WORD.vb} className={className} fill="currentColor" aria-hidden="true">
      <path d={WORD.d} fillRule="evenodd" />
    </svg>
  )
}

/** Logo horizontal: monograma SJ + CLINIC */
export default function Logo({ className = '', markClass = 'h-10', wordClass = 'h-[0.9rem]' }: { className?: string; markClass?: string; wordClass?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 text-gold ${className}`}>
      <LogoMark className={`${markClass} w-auto`} />
      <LogoWord className={`${wordClass} w-auto`} />
      <span className="sr-only">JS Clinic</span>
    </span>
  )
}
