import { address, links, nav, profile } from '../content/site'
import { Instagram, WhatsApp } from './Icons'

export function Footer({ base = '' }: { base?: string }) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-cocoa-deep pb-28 pt-20 text-champagne/75 sm:pb-12 lg:pt-28">
      <div className="wrap">
        <div className="grid gap-14 border-b border-ivory/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-serif text-3xl text-ivory">
              Dra. Vanessa <em className="text-gold-soft">Vanzela</em>
            </p>
            <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold-soft">
              {profile.profession} · {profile.specialty}
            </p>
            <p className="mt-2 text-sm">{profile.cro}</p>
            <div className="mt-8 flex gap-3">
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold-soft hover:text-gold-soft">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold-soft hover:text-gold-soft">
                <WhatsApp className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-3 lg:col-start-6">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ivory/50">Navegação</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
              {nav.map((n) => (
                <li key={n.href}><a href={`${base}${n.href}`} className="inline-block py-1.5 text-sm transition-colors hover:text-ivory">{n.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ivory/50">Endereço</p>
            <address className="mt-6 text-sm not-italic leading-relaxed">
              {profile.clinic}<br />
              {address.street}<br />
              {address.city} – {address.state} · CEP {address.zip}<br />
              {address.country}
            </address>
            <a href={links.maps} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block py-1 text-sm text-ivory underline underline-offset-4 hover:text-gold-soft">Como chegar</a>
            <p className="mt-6 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ivory/50">Contato</p>
            <p className="mt-3 text-sm leading-relaxed">
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">WhatsApp</a><br />
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">{links.instagramHandle}</a>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs leading-relaxed text-champagne/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name} · {profile.cro}. Todos os direitos reservados.</p>
          <p className="flex gap-6">
            <a href="/politica-de-privacidade" className="hover:text-ivory">Política de privacidade</a>
            <span>Responsável técnica: {profile.name}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
