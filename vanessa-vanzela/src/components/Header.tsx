import { useEffect, useState } from 'react'
import { links, nav, profile } from '../content/site'
import { useScrolled } from '../hooks/useScrolled'
import { useBodyLock } from '../hooks/useBodyLock'
import { Close, Instagram, WhatsApp } from './Icons'

/** `base` é '' na página inicial e '/' nas páginas internas. */
export function Header({ base = '' }: { base?: string }) {
  const scrolled = useScrolled(30)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')
  useBodyLock(open)

  // destaca o item do menu correspondente à seção visível
  useEffect(() => {
    if (base) return
    const sections = nav.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [base])

  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [open])

  const solid = scrolled || !!base

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-700 ease-[var(--ease-lux)] ${
          solid ? 'border-b border-line bg-ivory/88 shadow-[0_10px_40px_-24px_rgba(42,30,24,.25)] backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className={`wrap flex items-center justify-between transition-[height] duration-700 ease-[var(--ease-lux)] ${solid ? 'h-[68px]' : 'h-[84px]'}`}>
          <a href={`${base}#inicio`} className="group flex flex-col leading-none" aria-label={`${profile.name}, início`}>
            <span className="font-serif text-[1.2rem] tracking-[0.01em] text-cocoa sm:text-[1.32rem]">
              Dra. Vanessa <em className="text-gold">Vanzela</em>
            </span>
            <span className="mt-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.34em] text-taupe">{profile.specialty}</span>
          </a>

          <nav aria-label="Navegação principal" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={`${base}${n.href}`}
                    className={`relative py-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-cocoa after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 hover:after:scale-x-100 ${
                      active === n.href && !base ? 'text-cocoa after:scale-x-100' : 'text-cocoa/70 after:scale-x-0'
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative isolate hidden h-11 items-center overflow-hidden border border-cocoa bg-cocoa px-5 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-500 hover:text-cocoa sm:inline-flex"
            >
              <span aria-hidden="true" className="absolute inset-0 -z-10 translate-y-full bg-champagne transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-y-0" />
              Agendar consulta
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-movel"
              className="group grid h-11 w-11 place-items-center xl:hidden"
            >
              <span className="flex w-6 flex-col items-end gap-[7px]">
                <span className="block h-px w-6 bg-cocoa transition-all duration-500 group-hover:w-4" />
                <span className="block h-px w-4 bg-cocoa transition-all duration-500 group-hover:w-6" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* menu móvel */}
      <div
        id="menu-movel"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[70] flex flex-col bg-cocoa-deep text-ivory transition-[opacity,visibility] duration-700 ease-[var(--ease-lux)] xl:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="wrap flex h-[84px] items-center justify-between">
          <span className="font-serif text-[1.2rem]">
            Dra. Vanessa <em className="text-gold-soft">Vanzela</em>
          </span>
          <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-ivory/10">
            <Close className="h-6 w-6" />
          </button>
        </div>
        <nav aria-label="Navegação" className="wrap flex flex-1 flex-col justify-center">
          <ul className="space-y-1">
            {nav.map((n, i) => (
              <li
                key={n.href}
                className={`transition-all duration-700 ease-[var(--ease-lux)] ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{ transitionDelay: open ? `${120 + i * 55}ms` : '0ms' }}
              >
                <a
                  href={`${base}${n.href}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-2 font-serif text-[2.1rem] leading-tight transition-colors hover:text-gold-soft sm:text-5xl"
                >
                  <span className="font-sans text-[0.6rem] tracking-[0.2em] text-gold-soft/80">0{i + 1}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap space-y-3 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] items-center justify-center gap-3 bg-champagne text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-cocoa-deep"
          >
            <WhatsApp className="h-5 w-5" /> Agendar consulta
          </a>
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] items-center justify-center gap-3 border border-ivory/25 text-[0.7rem] font-semibold uppercase tracking-[0.24em]"
          >
            <Instagram className="h-5 w-5" /> {links.instagramHandle}
          </a>
        </div>
      </div>
    </>
  )
}
