import { Link, useParams } from 'react-router-dom'
import Picture from '../components/Picture'
import { ArrowLeft, ArrowRight, WhatsAppIcon } from '../components/Icons'
import { CATEGORIES, PROCEDURES } from '../data/content'
import { procedureMessage, site, whatsappUrl } from '../config/site'
import { useReveal } from '../hooks/useReveal'
import { useSeo } from '../hooks/useSeo'
import { ProcedureCard } from '../sections/Procedures'
import NotFound from './NotFound'

const STEPS = [
  { t: 'Avaliação', d: 'Uma conversa cuidadosa para entender suas expectativas, seu histórico e suas características.' },
  { t: 'Planejamento', d: 'A indicação e o plano de cuidado são definidos de forma individual, em conjunto com você.' },
  { t: 'Acompanhamento', d: 'Orientações claras e acompanhamento próximo em todas as etapas do processo.' },
]

export default function ProcedurePage() {
  const { slug } = useParams()
  const p = PROCEDURES.find((x) => x.slug === slug)
  useSeo({
    title: p ? `${p.seoTitle} | JS Clinic · Dra. Josiane Sales` : 'Página não encontrada | JS Clinic',
    description: p ? `${p.name} na JS Clinic, em Belo Horizonte. ${p.short} Agende sua avaliação com a Dra. Josiane Sales.` : '',
    path: `/procedimentos/${slug}`,
  })
  useReveal([slug])
  if (!p) return <NotFound />

  const cat = CATEGORIES.find((c) => c.id === p.category)!
  const related = PROCEDURES.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3)

  return (
    <>
      <section className="relative isolate overflow-hidden bg-espresso pt-32 pb-20 text-ivory sm:pt-40 lg:pb-28">
        <div className="container-lux grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <nav aria-label="Trilha" className="anim-rise flex flex-wrap items-center gap-2 text-[0.62rem] tracking-[0.26em] text-sand/60 uppercase">
              <Link to="/" className="hover:text-gold">Início</Link><span>/</span>
              <Link to="/#procedimentos" className="hover:text-gold">Procedimentos</Link><span>/</span>
              <span className="text-gold">{p.name}</span>
            </nav>
            <p className="anim-rise eyebrow mt-10" style={{ animationDelay: '.1s' }}>{cat.title}</p>
            <h1 className="display anim-rise mt-6 text-5xl sm:text-6xl lg:text-7xl" style={{ animationDelay: '.2s' }}>{p.name}</h1>
            <p className="anim-rise mt-8 max-w-lg text-[1.08rem] leading-relaxed text-sand/85" style={{ animationDelay: '.35s' }}>{p.intro}</p>
            <div className="anim-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '.5s' }}>
              <a href={whatsappUrl(procedureMessage(p.name))} target="_blank" rel="noopener" className="btn-gold"><WhatsAppIcon className="size-4" /> Quero agendar uma avaliação</a>
              <Link to="/#procedimentos" className="btn-line-light"><ArrowLeft /> Todos os procedimentos</Link>
            </div>
          </div>
          <div className="anim-fade lg:col-span-5 lg:col-start-8" style={{ animationDelay: '.2s' }}>
            <div className="overflow-hidden rounded-t-[999px] rounded-b-2xl">
              <Picture name={p.image} alt={p.name} eager sizes="(max-width: 1024px) 90vw, 40vw" className="anim-zoom aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 sm:py-28">
        <div className="container-lux">
          <p className="reveal eyebrow">Sua jornada na {site.name}</p>
          <h2 className="reveal display mt-6 max-w-2xl text-4xl sm:text-5xl">Um cuidado construído <em className="text-gold">junto com você.</em></h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-espresso/10 bg-espresso/10 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className={`reveal reveal-d${i + 1} bg-ivory p-8 sm:p-10`}>
                <span className="font-serif text-4xl font-light text-gold">0{i + 1}</span>
                <p className="mt-6 font-serif text-2xl">{s.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-espresso/65">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-8 max-w-2xl text-xs leading-relaxed text-taupe">
            Conteúdo informativo. A indicação de qualquer procedimento depende de avaliação profissional individual, e os resultados variam de pessoa para pessoa.
          </p>
        </div>
      </section>

      <section className="bg-sand py-24 sm:py-28">
        <div className="container-lux">
          <div className="reveal flex items-end justify-between gap-6 border-b border-espresso/15 pb-5">
            <h2 className="font-serif text-3xl font-light sm:text-4xl">Outros cuidados</h2>
            <Link to="/#procedimentos" className="link-lux hidden sm:inline-flex">Ver todos <ArrowRight className="size-3.5" /></Link>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {related.map((r, i) => (<div key={r.slug} className={`reveal reveal-d${i + 1}`}><ProcedureCard p={r} index={PROCEDURES.filter((x) => x.category === r.category).indexOf(r)} /></div>))}
          </div>
        </div>
      </section>
    </>
  )
}
