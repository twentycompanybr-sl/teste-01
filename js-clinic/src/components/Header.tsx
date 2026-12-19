import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { CloseIcon, InstagramIcon, WhatsAppIcon } from './Icons'
import { instagramUrl, whatsappUrl } from '../config/site'

export const NAV = [
  { label: 'Início', to: '/#inicio' },
  { label: 'Resultados', to: '/#resultados' },
  { label: 'A Clínica', to: '/#clinica' },
  { label: 'Procedimentos', to: '/#procedimentos' },
  { label: 'Contato', to: '/#contato' },
]

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-700 ease-lux ${
        solid ? 'border-gold/15 bg-espresso/92 backdrop-blur-md' : 'border-transparent bg-gradient-to-b from-espresso/60 to-transparent'
      }`}
    >
      <div className={`container-lux flex items-center justify-between transition-all duration-700 ease-lux ${solid ? 'h-[68px]' : 'h-[84px]'}`}>
        <Link to="/#inicio" aria-label="JS Clinic, página inicial" className="shrink-0">
          <Logo markClass={solid ? 'h-9' : 'h-11'} wordClass="h-[0.8rem]" className="transition-all duration-700" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="link-lux text-ivory/85 hover:text-ivory">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/#agendar" className="btn hidden border border-gold/70 text-gold hover:bg-gold hover:text-espresso sm:inline-flex">
            Agendar avaliação
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-11 place-content-center gap-[7px] text-ivory lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <span className="block h-px w-6 bg-current" />
            <span className="block h-px w-6 bg-current" />
            <span className="ml-auto block h-px w-4 bg-gold" />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex h-[100dvh] flex-col bg-espresso transition-all duration-700 ease-lux lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="container-lux flex h-[84px] items-center justify-between">
          <Logo markClass="h-11" wordClass="h-[0.8rem]" />
          <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-content-center text-ivory" aria-label="Fechar menu">
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Menu mobile" className="container-lux flex flex-1 flex-col justify-center gap-2">
          {NAV.map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
              className={`group flex items-baseline gap-5 border-b border-ivory/8 py-4 font-serif text-[2.3rem] leading-none font-light text-ivory transition-all duration-700 ease-lux ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <span className="font-sans text-[0.65rem] tracking-[0.3em] text-gold">0{i + 1}</span>
              <span className="group-hover:text-gold">{n.label}</span>
            </Link>
          ))}
        </nav>
        <div className="container-lux flex flex-col gap-4 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-gold w-full">
            <WhatsAppIcon className="size-4" /> Agendar avaliação
          </a>
          <a href={instagramUrl} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 py-2 text-xs tracking-[0.2em] text-sand/70">
            <InstagramIcon className="size-4" /> @jsclinic_oficial
          </a>
        </div>
      </div>
    </header>
  )
}
