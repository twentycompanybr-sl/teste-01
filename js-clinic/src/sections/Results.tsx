import { useMemo, useState } from 'react'
import Picture from '../components/Picture'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'
import { ExpandIcon, InstagramIcon } from '../components/Icons'
import { RESULTS, RESULT_FILTERS, type ResultCategory } from '../data/content'
import { instagramUrl } from '../config/site'
import { useReveal } from '../hooks/useReveal'

const NOTE = 'Resultados reais de pacientes da JS Clinic. Os resultados variam de pessoa para pessoa.'

export default function Results() {
  const [filter, setFilter] = useState<ResultCategory | 'todos'>('todos')
  const [open, setOpen] = useState<number | null>(null)
  const items = useMemo(() => (filter === 'todos' ? RESULTS : RESULTS.filter((r) => r.category === filter)), [filter])
  useReveal([filter])

  return (
    <section id="resultados" className="relative border-t border-gold/10 bg-espresso py-24 text-ivory sm:py-32">
      <div className="container-lux">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading light eyebrow="Resultados" title={<>A naturalidade está <em className="text-gold">nos detalhes.</em></>} />
          <div role="tablist" aria-label="Filtrar resultados por procedimento" className="reveal no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 lg:mx-0 lg:px-0">
            {RESULT_FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 shrink-0 rounded-full border px-6 text-[0.65rem] tracking-[0.24em] uppercase transition-all duration-500 ${
                  filter === f.id ? 'border-gold bg-gold text-espresso' : 'border-ivory/15 text-sand/75 hover:border-gold/60 hover:text-ivory'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="no-scrollbar -mx-6 mt-14 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3">
          {items.map((r, i) => (
            <figure key={r.image} className="reveal w-[86%] shrink-0 snap-center md:w-auto">
              <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-2xl bg-coffee text-left" aria-label={`Ampliar: ${r.title}`}>
                <Picture name={r.image} alt={r.alt} sizes="(max-width: 768px) 86vw, 33vw" className="aspect-square w-full object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.04]" />
                <span className="absolute right-4 bottom-4 grid size-10 place-content-center rounded-full bg-espresso/70 text-ivory opacity-90 backdrop-blur transition group-hover:bg-gold group-hover:text-espresso">
                  <ExpandIcon />
                </span>
              </button>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-serif text-xl">{r.title}</span>
                <span className="text-[0.6rem] tracking-[0.28em] text-gold uppercase">{String(i + 1).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="reveal mt-16 flex flex-col items-start gap-8 border-t border-ivory/10 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-lg text-xs leading-relaxed text-sand/55">{NOTE} As fotos são de caráter ilustrativo do trabalho realizado e não representam promessa de resultado.</p>
          <a href={instagramUrl} target="_blank" rel="noopener" className="btn-line-light">
            <InstagramIcon className="size-4" /> Veja mais no Instagram
          </a>
        </div>
      </div>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} note={NOTE} />
    </section>
  )
}
