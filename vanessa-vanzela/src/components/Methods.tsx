import { links, methods, photos } from '../content/site'
import { Button } from './Button'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function Methods() {
  const { boca, faceon } = methods
  return (
    <div id="metodos">
      {/* BOCA DA VANZELA */}
      <section aria-labelledby="boca-titulo" className="relative overflow-hidden bg-cocoa-deep py-24 text-ivory sm:py-32 lg:py-40">
        <span aria-hidden="true" className="pointer-events-none absolute -right-[8vw] -top-[6vw] select-none font-serif text-[46vw] italic leading-none text-ivory/[0.03] lg:text-[34vw]">V</span>
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal><p className="eyebrow">{boca.eyebrow}</p></Reveal>
            <Reveal delay={80}>
              <h2 id="boca-titulo" className="display mt-7 text-[3.2rem] leading-[0.95] sm:text-7xl lg:text-[6.2rem]">
                Boca da
                <span className="block italic text-gold-soft">Vanzela</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-8 max-w-md font-serif text-2xl italic leading-snug text-champagne">{boca.lead}</p>
            </Reveal>
            <Reveal delay={220} className="mt-8 max-w-md space-y-4 text-[0.98rem] leading-[1.85] text-champagne/75">
              {boca.body.length ? boca.body.map((p, i) => <p key={i}>{p}</p>) : <p>{boca.pending}</p>}
            </Reveal>
            <Reveal delay={280} className="mt-10">
              <Button href={links.whatsapp} variant="light">Quero conhecer</Button>
            </Reveal>
          </div>
          <Reveal variant="image" delay={150} className="relative lg:col-span-5 lg:col-start-8">
            <Photo img={photos.bocaDaVanzela} tone="dark" sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] w-full" />
            <span aria-hidden="true" className="absolute -bottom-4 -left-4 h-24 w-24 border-b border-l border-gold/60" />
          </Reveal>
        </div>
      </section>

      {/* FACEON */}
      <section aria-labelledby="faceon-titulo" className="relative overflow-hidden bg-champagne/45 py-24 sm:py-32 lg:py-40">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal variant="image" className="relative order-2 lg:order-1 lg:col-span-5">
            <Photo img={photos.faceOn} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[3/4] w-full" imgClassName="object-[50%_30%]" />
            {/* elemento gráfico: proporções faciais */}
            <svg aria-hidden="true" viewBox="0 0 300 400" className="pointer-events-none absolute inset-0 h-full w-full text-ivory/70" fill="none" stroke="currentColor" strokeWidth=".6">
              <line x1="150" y1="0" x2="150" y2="400" strokeDasharray="2 6" />
              <line x1="0" y1="133" x2="300" y2="133" strokeDasharray="2 6" />
              <line x1="0" y1="266" x2="300" y2="266" strokeDasharray="2 6" />
              <circle cx="150" cy="180" r="118" />
              <circle cx="150" cy="180" r="73" opacity=".6" />
            </svg>
            <p className="absolute bottom-4 left-4 bg-ivory/80 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.24em] text-cocoa backdrop-blur">Resultado · imagem autorizada</p>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <Reveal><p className="eyebrow">{faceon.eyebrow}</p></Reveal>
            <Reveal delay={80}>
              <h2 id="faceon-titulo" className="display mt-7 text-[3.6rem] leading-none text-cocoa sm:text-8xl lg:text-[7rem]">
                Face<span className="italic text-gold">ON</span>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 font-serif text-2xl italic text-taupe">{faceon.lead}</p>
            </Reveal>
            <ol className="mt-12 border-t border-cocoa/15">
              {faceon.pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={200 + i * 90} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-cocoa/15 py-6">
                  <span className="font-serif text-sm italic text-gold">0{i + 1}</span>
                  <div>
                    <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cocoa">{p.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-taupe">{p.text || faceon.pending}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={300} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={links.whatsapp}>Avaliação FaceON</Button>
              <Button href="#resultados" variant="outline">Ver resultados</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
