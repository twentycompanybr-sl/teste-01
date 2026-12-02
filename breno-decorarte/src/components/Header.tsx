import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { instagramUrl, site, whatsappLink } from '../config/site';
import { buttonClass } from './Button';
import { Close, Instagram, WhatsApp } from './Icons';
import { Logo } from './Logo';

export const navItems = [
  { to: '/', label: 'Início' },
  { to: '/sobre', label: 'Sobre nós' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/portfolio', label: 'Portfólio' },
  { to: '/depoimentos', label: 'Depoimentos' },
  { to: '/contato', label: 'Contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-offwhite focus:px-4 focus:py-3 focus:text-petroleo">
        Pular para o conteúdo
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-lux ${
          solid ? 'bg-petroleo/95 shadow-[0_1px_0_rgba(196,167,125,.18)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className={`mx-auto flex max-w-site items-center justify-between px-5 transition-all duration-700 ease-lux sm:px-8 lg:px-12 ${solid ? 'h-[68px]' : 'h-[84px] lg:h-[100px]'}`}>
          <Link
            to="/"
            aria-label={`${site.name} — página inicial`}
            className={`relative z-[70] shrink-0 transition-opacity duration-700 ease-lux ${pathname === '/' && !scrolled && !open ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
          >
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9 xl:gap-11">
              {navItems.slice(1).map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `nav-link relative py-2 text-[0.68rem] font-medium uppercase tracking-wide2 text-offwhite/85 transition-colors hover:text-offwhite ${isActive ? 'is-active text-offwhite' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contato" className={buttonClass('champagne', 'hidden !min-h-[46px] !px-6 !py-3 sm:inline-flex')}>
              Solicitar orçamento
            </Link>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="relative z-[70] -mr-2 flex h-12 w-12 items-center justify-center text-offwhite lg:hidden"
            >
              {open ? (
                <Close className="h-7 w-7" />
              ) : (
                <span className="flex w-7 flex-col items-end gap-[7px]" aria-hidden>
                  <span className="block h-px w-7 bg-current" />
                  <span className="block h-px w-5 bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-petroleo-deep px-6 pb-8 pt-28 text-offwhite transition-[opacity,visibility] duration-500 ease-lux lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden>
          <div className="absolute -right-24 top-24 h-80 w-80 rounded-full border border-champagne" />
          <div className="absolute -right-10 top-40 h-80 w-80 rounded-full border border-champagne" />
        </div>
        <nav aria-label="Menu mobile" className="relative flex-1 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map((item, i) => (
              <li
                key={item.to}
                className={`transition-all duration-700 ease-lux ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) =>
                    `flex items-baseline gap-5 border-b border-offwhite/10 py-4 font-serif text-[2.1rem] leading-none transition-colors ${isActive ? 'text-champagne' : 'text-offwhite'}`
                  }
                >
                  <span className="w-6 font-sans text-[0.62rem] tracking-label text-champagne/80">0{i + 1}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div
          className={`relative space-y-5 pt-6 transition-all delay-500 duration-700 ease-lux ${open ? 'opacity-100' : 'opacity-0'}`}
        >
          <Link to="/contato" tabIndex={open ? 0 : -1} className={buttonClass('champagne', 'w-full')}>
            Solicitar orçamento
          </Link>
          <div className="flex items-center justify-center gap-6 text-offwhite/80">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="flex items-center gap-2 text-[0.68rem] uppercase tracking-wide2">
              <WhatsApp className="h-5 w-5" /> WhatsApp
            </a>
            {instagramUrl && (
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="flex items-center gap-2 text-[0.68rem] uppercase tracking-wide2">
                <Instagram className="h-5 w-5" /> Instagram
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
