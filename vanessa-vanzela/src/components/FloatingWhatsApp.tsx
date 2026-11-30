import { links } from '../content/site'
import { useScrolled } from '../hooks/useScrolled'
import { WhatsApp } from './Icons'

/** Botão flutuante e discreto de WhatsApp, presente em todas as páginas. */
export function FloatingWhatsApp() {
  const show = useScrolled(400)
  return (
    <a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full border border-champagne/25 bg-cocoa pl-[17px] pr-[17px] text-champagne shadow-[0_18px_40px_-14px_rgba(42,30,24,.6)] transition-all duration-700 ease-[var(--ease-lux)] hover:bg-cocoa-deep sm:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <WhatsApp className="h-[22px] w-[22px] shrink-0" />
      <span className="max-w-0 whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.22em] opacity-0 transition-all duration-700 ease-[var(--ease-lux)] group-hover:ml-3 group-hover:max-w-[12rem] group-hover:opacity-100">
        Agendar consulta
      </span>
    </a>
  )
}
