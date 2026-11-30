import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  variant?: 'fade' | 'image'
}

/** Revela o conteúdo suavemente quando ele entra na tela. */
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0, variant = 'fade' }: Props) {
  const { ref, inView } = useInView<HTMLElement>()
  const base = variant === 'image' ? 'reveal-img' : 'reveal'
  return (
    <Tag ref={ref} className={`${base} ${inView ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}
