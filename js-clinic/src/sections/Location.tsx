import { ClockIcon, InstagramIcon, PinIcon, WhatsAppIcon } from '../components/Icons'
import { instagramUrl, mapEmbedUrl, mapRouteUrl, site, whatsappUrl } from '../config/site'

export default function Location() {
  return (
    <section id="contato" className="bg-ivory py-24 sm:py-32">
      <div className="container-lux grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="reveal eyebrow">Localização e contato</p>
          <h2 className="reveal display mt-6 text-[2.5rem] uppercase sm:text-5xl lg:text-[3.3rem]">
            Estamos esperando <em className="text-gold normal-case">por você.</em>
          </h2>

          <ul className="mt-12 divide-y divide-espresso/10 border-y border-espresso/10">
            <li className="reveal flex gap-5 py-6">
              <PinIcon className="mt-0.5 size-5 shrink-0 text-gold" />
              <div>
                <p className="text-[0.62rem] tracking-[0.3em] text-taupe uppercase">Endereço</p>
                <p className="mt-1.5 font-serif text-[1.45rem] leading-snug">{site.address || `${site.city} — ${site.state}`}</p>
                {site.address && <p className="text-sm text-espresso/60">{site.city} — {site.state}</p>}
              </div>
            </li>
            <li className="reveal flex gap-5 py-6">
              <ClockIcon className="mt-0.5 size-5 shrink-0 text-gold" />
              <div>
                <p className="text-[0.62rem] tracking-[0.3em] text-taupe uppercase">Horários</p>
                {site.hours.length ? (
                  <dl className="mt-1.5 space-y-1">
                    {site.hours.map((h) => (<div key={h.days} className="flex gap-4"><dt className="w-32 text-espresso/70">{h.days}</dt><dd>{h.time}</dd></div>))}
                  </dl>
                ) : (
                  <p className="mt-1.5 leading-relaxed text-espresso/75">Consulte a disponibilidade de horários pelo WhatsApp.</p>
                )}
              </div>
            </li>
            <li className="reveal flex gap-5 py-6">
              <InstagramIcon className="mt-0.5 size-5 shrink-0 text-gold" />
              <div>
                <p className="text-[0.62rem] tracking-[0.3em] text-taupe uppercase">Instagram</p>
                <a href={instagramUrl} target="_blank" rel="noopener" className="mt-1.5 inline-block font-serif text-[1.45rem] hover:text-gold">@{site.instagram}</a>
              </div>
            </li>
          </ul>

          <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-gold"><WhatsAppIcon className="size-4" /> Falar no WhatsApp</a>
            <a href={mapRouteUrl} target="_blank" rel="noopener" className="btn-line-dark"><PinIcon className="size-4" /> Como chegar</a>
          </div>
        </div>

        <div className="reveal reveal-d1 lg:col-span-7">
          <div className="relative h-[420px] overflow-hidden rounded-3xl border border-espresso/10 bg-sand sm:h-[520px] lg:h-full lg:min-h-[560px]">
            <iframe
              title="Mapa: localização da JS Clinic em Belo Horizonte"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[85%] sepia-[25%] contrast-[0.95]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
