import { useState } from 'react'
import { address, links, profile } from '../content/site'
import { useInView } from '../hooks/useInView'
import { Button } from './Button'
import { Instagram, MapPin, WhatsApp } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Location() {
  const { ref, inView } = useInView<HTMLDivElement>('300px 0px')
  const [loaded, setLoaded] = useState(false)

  return (
    <section id="localizacao" className="relative bg-cocoa-deep py-24 text-ivory sm:py-32 lg:py-40">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="light"
            eyebrow="Localização"
            title={['Estamos esperando', 'por você.']}
            subtitle="Um espaço preparado para receber você com cuidado, conforto e excelência."
          />

          <Reveal delay={200}>
            <address className="mt-12 flex gap-5 border-y border-ivory/12 py-8 not-italic">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-gold-soft" />
              <div className="leading-relaxed">
                <p className="font-serif text-xl text-ivory">{profile.name}</p>
                <p className="mt-2 text-champagne/80">{address.street}</p>
                <p className="text-champagne/80">{address.city} – {address.state}</p>
                <p className="text-champagne/80">CEP {address.zip} · {address.country}</p>
              </div>
            </address>
          </Reveal>

          <Reveal delay={260} className="mt-10 flex flex-col gap-3">
            <Button href={links.maps} variant="light" icon={<MapPin />} className="w-full">Como chegar</Button>
            <Button href={links.whatsapp} variant="ghost-light" icon={<WhatsApp />} arrow={false} className="w-full">Agendar minha consulta</Button>
            <Button href={links.instagram} variant="ghost-light" icon={<Instagram />} arrow={false} className="w-full">Acompanhe no Instagram</Button>
          </Reveal>
        </div>

        <Reveal variant="image" delay={120} className="lg:col-span-7">
          <div ref={ref} className="relative h-full min-h-[380px] overflow-hidden bg-cocoa sm:min-h-[480px]">
            {inView && (
              <iframe
                title={`Mapa: ${address.street}, ${address.city} – ${address.state}`}
                src={links.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setLoaded(true)}
                className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-1000 [filter:grayscale(.85)_sepia(.25)_contrast(.95)_brightness(1.02)] ${loaded ? 'opacity-100' : 'opacity-0'}`}
              />
            )}
            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 bg-ivory px-5 py-4 text-cocoa shadow-xl transition-colors hover:bg-champagne sm:left-auto sm:right-6 sm:bottom-6 sm:w-80"
            >
              <span>
                <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-gold">Abrir no Google Maps</span>
                <span className="mt-1 block font-serif text-lg">{address.street}</span>
              </span>
              <MapPin className="h-5 w-5 shrink-0" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
