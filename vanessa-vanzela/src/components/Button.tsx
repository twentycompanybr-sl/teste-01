import type { ReactNode, MouseEventHandler } from 'react'
import { ArrowRight } from './Icons'

type Variant = 'solid' | 'outline' | 'light' | 'ghost-light'

type Props = {
  children: ReactNode
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  variant?: Variant
  icon?: ReactNode
  arrow?: boolean
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  ariaLabel?: string
}

const styles: Record<Variant, { base: string; fill: string }> = {
  solid: { base: 'bg-cocoa text-ivory border-cocoa hover:text-cocoa-deep', fill: 'bg-champagne' },
  outline: { base: 'border-cocoa/35 text-cocoa hover:text-ivory hover:border-cocoa', fill: 'bg-cocoa' },
  light: { base: 'bg-ivory text-cocoa border-ivory hover:text-ivory', fill: 'bg-gold' },
  'ghost-light': { base: 'border-ivory/40 text-ivory hover:text-cocoa hover:border-ivory', fill: 'bg-ivory' },
}

/**
 * Botão com microinteração: o preenchimento sobe por trás do texto
 * e a seta desliza suavemente ao passar o mouse ou tocar.
 */
export function Button({ children, href, onClick, variant = 'solid', icon, arrow = true, className = '', type = 'button', disabled, ariaLabel }: Props) {
  const s = styles[variant]
  const cls = `group relative isolate inline-flex min-h-[54px] items-center justify-center gap-3 overflow-hidden border px-7 text-[0.7rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-500 ease-[var(--ease-lux)] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-60 ${s.base} ${className}`
  const inner = (
    <>
      <span aria-hidden="true" className={`absolute inset-0 -z-10 translate-y-[101%] transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-y-0 ${s.fill}`} />
      {icon && <span className="h-[18px] w-[18px] shrink-0">{icon}</span>}
      <span className="whitespace-nowrap">{children}</span>
      {arrow && <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-x-1" />}
    </>
  )
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} aria-label={ariaLabel} className={cls}>
      {inner}
    </button>
  )
}
