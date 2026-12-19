import { useEffect, useState } from 'react'
import { whatsappUrl } from '../config/site'
import { WhatsAppIcon } from './Icons'

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener"
      aria-label="Conversar pelo WhatsApp"
      className={`group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-full border border-gold/40 bg-espresso/95 p-1.5 pr-1.5 text-ivory shadow-[0_18px_40px_-12px_rgba(38,26,20,.55)] backdrop-blur transition-all duration-700 ease-lux sm:right-6 sm:bottom-6 sm:pl-5 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span className="hidden text-[0.65rem] tracking-[0.24em] uppercase sm:inline">Agende pelo WhatsApp</span>
      <span className="grid size-12 place-content-center rounded-full bg-gold text-espresso transition-transform duration-500 group-hover:scale-105">
        <WhatsAppIcon className="size-[22px]" />
      </span>
    </a>
  )
}
