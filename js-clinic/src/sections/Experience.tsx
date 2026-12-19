import { useState } from 'react'
import Picture from '../components/Picture'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'
import { SPACES } from '../data/content'

export default function Experience() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="espaco" className="bg-coffee py-24 text-ivory sm:py-32">
      <div className="container-lux">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading light eyebrow="A experiência JS Clinic" title={<>Um espaço pensado <em className="text-gold">para você.</em></>} />
          <p className="reveal max-w-sm text-sm leading-relaxed text-sand/70">
            Madeira, luz indireta e detalhes em dourado compõem um ambiente acolhedor, preparado para que cada visita seja tranquila e confortável.
          </p>
        </div>
        <div className="mt-14 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {SPACES.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Ampliar foto: ${s.title}`}
              className={`reveal group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-espresso sm:mb-5 reveal-d${(i % 3) + 1}`}
            >
              <Picture name={s.image} alt={s.alt} sizes="(max-width: 768px) 50vw, 40vw" className="h-auto w-full transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.05]" />
              <span className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="absolute right-4 bottom-4 left-4 text-left text-[0.6rem] tracking-[0.3em] uppercase sm:bottom-5 sm:left-5">{s.title}</span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox items={SPACES} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  )
}
