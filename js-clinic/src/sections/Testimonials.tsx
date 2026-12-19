import { useRef } from 'react'
import SectionHeading from '../components/SectionHeading'
import { ArrowLeft, ArrowRight, InstagramIcon } from '../components/Icons'
import { TESTIMONIALS } from '../data/content'
import { instagramUrl, site } from '../config/site'

function Stars() {
  return (
    <div className="flex gap-1 text-gold" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: 'smooth' })
  const has = TESTIMONIALS.length > 0

  return (
    <section id="depoimentos" className="bg-sand py-24 sm:py-32">
      <div className="container-lux">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Depoimentos" title={<>A confiança de quem <em className="text-gold">conhece nosso trabalho.</em></>} />
          {has && (
            <div className="reveal flex gap-3">
              <button type="button" onClick={() => scroll(-1)} aria-label="Depoimento anterior" className="grid size-12 place-content-center rounded-full border border-espresso/20 hover:border-gold hover:text-gold"><ArrowLeft className="size-5" /></button>
              <button type="button" onClick={() => scroll(1)} aria-label="Próximo depoimento" className="grid size-12 place-content-center rounded-full border border-espresso/20 hover:border-gold hover:text-gold"><ArrowRight className="size-5" /></button>
            </div>
          )}
        </div>

        {has ? (
          <div ref={track} className="no-scrollbar -mx-6 mt-14 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 md:mx-0 md:px-0">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name + t.text.slice(0, 12)} className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-espresso/10 bg-ivory p-8 sm:w-[60%] lg:w-[calc((100%-2.5rem)/3)]">
                <Stars />
                <blockquote className="mt-6 flex-1 font-serif text-[1.35rem] leading-snug font-light">“{t.text}”</blockquote>
                <figcaption className="mt-8 border-t border-espresso/10 pt-5 text-xs tracking-[0.2em] uppercase">
                  {t.name}{t.procedure && <span className="text-taupe"> · {t.procedure}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="reveal mt-14 grid overflow-hidden rounded-2xl border border-espresso/10 bg-ivory md:grid-cols-12">
            <div className="flex flex-col justify-center p-8 sm:p-12 md:col-span-7">
              <Stars />
              <p className="mt-6 font-serif text-[1.7rem] leading-snug font-light sm:text-3xl">
                Cada paciente vive uma experiência única. Em breve, os relatos de quem já passou pela {site.name} estarão reunidos aqui.
              </p>
              <p className="mt-5 text-sm text-espresso/60">Enquanto isso, acompanhe o dia a dia da clínica e os comentários de pacientes no Instagram.</p>
            </div>
            <div className="flex items-center border-t border-espresso/10 bg-espresso p-8 text-ivory sm:p-12 md:col-span-5 md:border-t-0">
              <div>
                <p className="text-[0.62rem] tracking-[0.3em] text-gold uppercase">Instagram oficial</p>
                <p className="mt-3 font-serif text-3xl">@{site.instagram}</p>
                <a href={instagramUrl} target="_blank" rel="noopener" className="btn-line-light mt-8"><InstagramIcon className="size-4" /> Seguir a clínica</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
