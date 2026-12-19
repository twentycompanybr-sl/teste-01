import { Link } from 'react-router-dom'
import Picture from '../components/Picture'
import SectionHeading from '../components/SectionHeading'
import { ArrowRight, WhatsAppIcon } from '../components/Icons'
import { CATEGORIES, PROCEDURES, type Procedure } from '../data/content'
import { procedureMessage, whatsappUrl } from '../config/site'

export function ProcedureCard({ p, index }: { p: Procedure; index: number }) {
  return (
    <article className="group flex h-full flex-col">
      <Link to={`/procedimentos/${p.slug}`} className="relative block overflow-hidden rounded-2xl bg-coffee" aria-label={`Saiba mais sobre ${p.name}`}>
        <Picture name={p.image} alt="" sizes="(max-width: 768px) 80vw, 25vw" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.05]" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/0 to-transparent" />
        <span className="absolute top-4 left-4 font-serif text-sm text-ivory/90">{String(index + 1).padStart(2, '0')}</span>
      </Link>
      <h4 className="mt-6 font-serif text-[1.65rem] leading-tight">{p.name}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso/65">{p.short}</p>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-espresso/10 pt-5">
        <Link to={`/procedimentos/${p.slug}`} className="link-lux whitespace-nowrap text-espresso">
          Saiba mais <ArrowRight className="size-3.5" />
        </Link>
        <a href={whatsappUrl(procedureMessage(p.name))} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-espresso/15 px-4 text-[0.62rem] tracking-[0.2em] uppercase transition hover:border-gold hover:bg-gold hover:text-espresso" aria-label={`Tenho interesse em ${p.name}: agendar pelo WhatsApp`}>
          <WhatsAppIcon className="size-3.5" /> Agendar
        </a>
      </div>
    </article>
  )
}

export default function Procedures() {
  return (
    <section id="procedimentos" className="bg-sand py-24 sm:py-32">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Procedimentos"
          title={<>Excelência em <em className="text-gold">cada detalhe.</em></>}
          intro="Conheça os cuidados e tratamentos oferecidos pela JS Clinic."
        />
        {CATEGORIES.map((cat, ci) => {
          const items = PROCEDURES.filter((p) => p.category === cat.id)
          return (
            <div key={cat.id} className="mt-20 first-of-type:mt-16">
              <div className="reveal flex items-end justify-between gap-6 border-b border-espresso/15 pb-5">
                <h3 className="font-serif text-[1.9rem] leading-none font-light sm:text-4xl">
                  <span className="mr-4 align-middle font-sans text-[0.65rem] tracking-[0.3em] text-gold">0{ci + 1}</span>
                  {cat.title}
                </h3>
                <span className="hidden text-[0.65rem] tracking-[0.3em] text-taupe uppercase sm:block">{items.length} cuidados</span>
              </div>
              <div className="no-scrollbar -mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-4">
                {items.map((p, i) => (
                  <div key={p.slug} className={`reveal reveal-d${(i % 3) + 1} w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto`}>
                    <ProcedureCard p={p} index={i} />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-[0.6rem] tracking-[0.3em] text-taupe uppercase md:hidden">Deslize para ver mais</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
