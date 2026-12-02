import { Link } from 'react-router-dom';
import { formatPhone, hasWhatsApp, instagramUrl, site, whatsappLink } from '../config/site';
import { services } from '../data/services';
import { navItems } from './Header';
import { Instagram, Mail, Pin, WhatsApp } from './Icons';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-petroleo-deep text-offwhite/75">
      <div className="mx-auto max-w-site px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" aria-label={`${site.name} — página inicial`} className="inline-block">
              <Logo size="lg" />
            </Link>
            <p className="mt-8 max-w-sm font-serif text-[1.35rem] italic leading-snug text-offwhite/90">
              Há {site.yearsOfExperience} anos transformando sonhos em cenários inesquecíveis.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="eyebrow-sm">Navegação</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {navItems.map((i) => (
                  <li key={i.to}>
                    <Link to={i.to} className="footer-link">{i.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow-sm">Serviços</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/servicos#${s.slug}`} className="footer-link">{s.title.replace('Decoração de ', '').replace(/^./, (c) => c.toUpperCase())}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow-sm">Contato</h2>
              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="footer-link inline-flex items-center gap-3">
                    <WhatsApp className="h-4 w-4 text-champagne" />
                    {hasWhatsApp ? formatPhone(site.whatsapp) : 'WhatsApp'}
                  </a>
                </li>
                {instagramUrl && (
                  <li>
                    <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-link inline-flex items-center gap-3">
                      <Instagram className="h-4 w-4 text-champagne" />@{site.instagram}
                    </a>
                  </li>
                )}
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className="footer-link inline-flex items-center gap-3">
                      <Mail className="h-4 w-4 text-champagne" />{site.email}
                    </a>
                  </li>
                )}
                {(site.address || site.serviceArea || site.city) && (
                  <li className="flex gap-3">
                    <Pin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                    <span>{site.address || site.serviceArea || site.city}</span>
                  </li>
                )}
              </ul>
              <Link to="/contato" className="mt-8 inline-block border-b border-champagne pb-1 text-[0.68rem] font-medium uppercase tracking-wide2 text-offwhite transition-colors hover:text-champagne">
                Solicitar orçamento
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-offwhite/10 pt-8 text-[0.7rem] tracking-wide text-offwhite/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
          {site.demo && <p>Versão de demonstração · fotografias ilustrativas</p>}
        </div>
      </div>
    </footer>
  );
}
