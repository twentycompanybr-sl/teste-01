import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Img } from '../content/site'
import { Photo } from './Photo'

type Props = {
  before: Img
  after: Img
  className?: string
  /** Posição do recorte das fotos (ex.: '50% 25%'). */
  focus?: string
  sizes?: string
}

/**
 * Comparador antes/depois. Arraste (mouse ou dedo), toque em qualquer
 * ponto ou use as setas do teclado. A rolagem vertical no celular
 * continua funcionando (touch-action: pan-y).
 */
export function BeforeAfter({ before, after, className = '', focus = '50% 28%', sizes = '(min-width:1024px) 33vw, 90vw' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)

  const move = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    setDragging(true)
    move(e.clientX)
  }
  const key = (e: KeyboardEvent) => {
    const k = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key]
    if (k === undefined) return
    e.preventDefault()
    setPos((p) => Math.min(100, Math.max(0, p + k)))
  }

  return (
    <div
      ref={box}
      onPointerDown={down}
      onPointerMove={(e) => dragging && move(e.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={`relative select-none overflow-hidden bg-champagne [touch-action:pan-y] ${dragging ? 'cursor-grabbing' : 'cursor-ew-resize'} ${className}`}
    >
      <Photo img={after} sizes={sizes} className="absolute inset-0" imgClassName="pointer-events-none" imgStyle={{ objectPosition: focus }} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Photo img={before} sizes={sizes} className="absolute inset-0" imgClassName="pointer-events-none" imgStyle={{ objectPosition: focus }} />
      </div>

      <span className={`pointer-events-none absolute left-4 top-4 bg-cocoa-deep/55 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.26em] text-ivory backdrop-blur transition-opacity duration-300 ${pos < 14 ? 'opacity-0' : ''}`}>Antes</span>
      <span className={`pointer-events-none absolute right-4 top-4 bg-ivory/80 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.26em] text-cocoa backdrop-blur transition-opacity duration-300 ${pos > 86 ? 'opacity-0' : ''}`}>Depois</span>

      {/* divisória e alça */}
      <div className="pointer-events-none absolute inset-y-0 w-px bg-ivory/90 shadow-[0_0_0_.5px_rgba(42,30,24,.15)]" style={{ left: `${pos}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes e depois"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% antes`}
          onKeyDown={key}
          className={`pointer-events-auto absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ivory/80 bg-ivory/25 text-ivory shadow-[0_8px_30px_-8px_rgba(42,30,24,.5)] backdrop-blur-md transition-transform duration-300 ${dragging ? 'scale-110' : ''}`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <path d="M9 7 4 12l5 5M15 7l5 5-5 5" />
          </svg>
        </div>
      </div>
    </div>
  )
}
