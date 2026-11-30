import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  eyebrow?: string
  /** Primeira linha em estilo reto e segunda em itálico. */
  title: string[]
  subtitle?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left', tone = 'dark', className = '', as: H = 'h2' }: Props) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal>
          <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={80}>
        <H className={`display mt-6 text-[2.3rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] ${tone === 'light' ? 'text-ivory' : 'text-cocoa'}`}>
          {title.map((line, i) => (
            <span key={line} className={`block ${i > 0 ? 'italic text-gold' : ''}`}>
              {line}
            </span>
          ))}
        </H>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p className={`mt-6 text-[0.98rem] leading-relaxed sm:text-lg ${center ? 'mx-auto' : ''} max-w-xl ${tone === 'light' ? 'text-champagne/80' : 'text-taupe'}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
