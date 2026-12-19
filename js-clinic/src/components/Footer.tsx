import { Link } from 'react-router-dom'
import Logo from './Logo'
import { NAV } from './Header'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { instagramUrl, site, whatsappUrl } from '../config/site'
import { PROCEDURES } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-espresso text-sand/70">
      <div className="container-lux grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo markClass="h-14" wordClass="h-4" />
          <p className="mt-7 max-w-xs text-sm leading-relaxed">
            Estética facial e odontológica com atendimento individualizado, em {site.city} — {site.state}.
          </p>
          <div className="mt-7 flex gap-3">
            <a href={instagramUrl} target="_blank" rel="noopener" aria-label="Instagram da JS Clinic" className="grid size-11 place-content-center rounded-full border border-ivory/15 transition hover:border-gold hover:text-gold">
              <InstagramIcon className="size-[18px]" />
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener" aria-label="WhatsApp da JS Clinic" className="grid size-11 place-content-center rounded-full border border-ivory/15 transition hover:border-gold hover:text-gold">
              <WhatsAppIcon className="size-[18px]" />
            </a>
          </div>
        </div>
        <nav aria-label="Rodapé" className="md:col-span-2">
          <p className="text-[0.65rem] tracking-[0.3em] text-gold uppercase">Navegação</p>
          <ul className="mt-6 space-y-3 text-sm">
            {NAV.map((n) => (<li key={n.to}><Link to={n.to} className="transition hover:text-gold">{n.label}</Link></li>))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="text-[0.65rem] tracking-[0.3em] text-gold uppercase">Procedimentos</p>
          <ul className="mt-6 space-y-3 text-sm">
            {PROCEDURES.map((p) => (<li key={p.slug}><Link to={`/procedimentos/${p.slug}`} className="transition hover:text-gold">{p.name}</Link></li>))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[0.65rem] tracking-[0.3em] text-gold uppercase">Contato</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>{site.address ? `${site.address} · ` : ''}{site.city} — {site.state}</li>
            <li><a href={instagramUrl} target="_blank" rel="noopener" className="hover:text-gold">@{site.instagram}</a></li>
            <li><Link to="/#agendar" className="hover:text-gold">Agendar avaliação</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/8">
        <div className="container-lux flex flex-col gap-2 py-7 text-[0.7rem] tracking-wide text-sand/45 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} · {site.doctor}, {site.role.toLowerCase()}.</p>
          <p>Os resultados variam de pessoa para pessoa. Conteúdo informativo, não substitui uma avaliação profissional.</p>
        </div>
      </div>
    </footer>
  )
}
