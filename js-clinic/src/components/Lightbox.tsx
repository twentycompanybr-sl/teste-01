import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { img } from '../data/content'
import { ArrowLeft, ArrowRight, CloseIcon } from './Icons'

export type LightboxItem = { image: string; title: string; alt: string }

export default function Lightbox({ items, index, onClose, onChange, note }: { items: LightboxItem[]; index: number | null; onClose: () => void; onChange: (i: number) => void; note?: string }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const open = index !== null
  const item = open ? items[index] : null
  const go = (d: number) => index !== null && onChange((index + d + items.length) % items.length)

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prevFocus?.focus() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index])

  if (!item) return null
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="anim-fade fixed inset-0 z-[80] flex flex-col bg-espresso/97 text-ivory backdrop-blur"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-[0.68rem] tracking-[0.3em] text-gold uppercase">
          {String(index! + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="grid size-11 place-content-center rounded-full border border-ivory/15 hover:border-gold hover:text-gold" aria-label="Fechar">
          <CloseIcon className="size-5" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img key={item.image} src={img(item.image)} alt={item.alt} className="anim-fade max-h-full max-w-full rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
        {items.length > 1 && (
          <>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Anterior" className="absolute left-3 hidden size-12 place-content-center rounded-full border border-ivory/20 bg-espresso/60 hover:border-gold hover:text-gold sm:left-6 sm:grid">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Próxima" className="absolute right-3 hidden size-12 place-content-center rounded-full border border-ivory/20 bg-espresso/60 hover:border-gold hover:text-gold sm:right-6 sm:grid">
              <ArrowRight className="size-5" />
            </button>
          </>
        )}
      </div>
      <div className="px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="font-serif text-2xl font-light">{item.title}</p>
        {note && <p className="mt-1 text-xs text-sand/55">{note}</p>}
        {items.length > 1 && (
          <div className="mt-4 flex justify-center gap-6 sm:hidden">
            <button type="button" onClick={() => go(-1)} aria-label="Anterior" className="grid size-11 place-content-center rounded-full border border-ivory/20"><ArrowLeft className="size-5" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Próxima" className="grid size-11 place-content-center rounded-full border border-ivory/20"><ArrowRight className="size-5" /></button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
