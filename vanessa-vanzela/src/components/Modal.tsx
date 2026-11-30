import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useBodyLock } from '../hooks/useBodyLock'
import { Close } from './Icons'

type Props = {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  /** 'panel': janela lateral clara. 'stage': tela escura para imagens. */
  variant?: 'panel' | 'stage'
  onKey?: (e: KeyboardEvent) => void
}

export function Modal({ open, onClose, label, children, variant = 'panel', onKey }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<Element | null>(null)
  useBodyLock(open)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    const t = window.setTimeout(() => ref.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus(), 30)
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
      onKey?.(e)
    }
    document.addEventListener('keydown', handler)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', handler)
      if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus()
    }
  }, [open, onClose, onKey])

  if (!open) return null

  const stage = variant === 'stage'
  return createPortal(
    <div ref={ref} role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-[80]">
      <div
        className={`absolute inset-0 animate-[fade_.5s_var(--ease-lux)_both] ${stage ? 'bg-cocoa-deep/95' : 'bg-cocoa-deep/55 backdrop-blur-sm'}`}
        onClick={onClose}
      />
      <button
        data-autofocus
        onClick={onClose}
        aria-label="Fechar"
        className={`absolute right-3 top-3 z-20 grid h-12 w-12 place-items-center rounded-full transition-colors sm:right-6 sm:top-6 ${stage ? 'text-ivory hover:bg-ivory/10' : 'bg-ivory text-cocoa hover:bg-champagne'}`}
      >
        <Close className="h-5 w-5" />
      </button>
      {stage ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 sm:p-14">
          <div className="pointer-events-auto max-h-full w-full animate-[rise_.6s_var(--ease-lux)_both]">{children}</div>
        </div>
      ) : (
        <div className="absolute inset-y-0 right-0 flex w-full max-w-[640px] animate-[slide_.6s_var(--ease-lux)_both] flex-col overflow-y-auto bg-ivory shadow-2xl">
          {children}
        </div>
      )}
    </div>,
    document.body,
  )
}
