import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { site, whatsappLink } from '../config/site';
import { WhatsApp } from './Icons';

/** Botão flutuante de WhatsApp — aparece após uma pequena rolagem. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const message = `Olá, ${site.name}! Vim pelo site e gostaria de conversar sobre a decoração do meu evento.`;

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-petroleo text-offwhite shadow-[0_12px_30px_-8px_rgba(22,53,56,.6)] ring-1 ring-champagne/40 transition-all duration-500 ease-lux hover:bg-petroleo-deep hover:ring-champagne sm:right-8 ${
        show && pathname !== '/contato' ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <WhatsApp className="h-6 w-6 transition-transform duration-500 ease-lux group-hover:scale-110" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-grafite px-3 py-2 text-[0.65rem] uppercase tracking-wide2 text-offwhite opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
        Fale conosco
      </span>
    </a>
  );
}
