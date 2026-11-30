import { useCallback, useEffect, useRef, useState } from 'react'
import { links, procedures, profile, type Procedure } from '../content/site'
import { Button } from './Button'
import { ArrowUpRight, ChevronLeft, ChevronRight, WhatsApp } from './Icons'
import { Modal } from './Modal'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Procedures() {
  const track = useRef<HTMLUListElement>(null)
  const [progress, setProgress] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [openId, setOpenId] = useState<string | null>(null)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 1)
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const w = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * w, behavior: 'smooth' })
  }

  const current = procedures.find((p) => p.id === openId) ?? null
  const close = useCallback(() => setOpenId(null), [])

  return (
    <section id="procedimentos" className="overflow-hidden bg-sand py-24 sm:py-32 lg:py-40">
      <div className="wrap flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Procedimentos"
          title={['Cuidado pensado', 'para cada rosto.']}
          subtitle="Conheça os procedimentos realizados pela Dra. Vanessa. A indicação de cada um é sempre definida em avaliação individual."
        />
        <Reveal className="hidden gap-2 lg:flex">
          <ArrowBtn label="Anterior" disabled={edges.start} onClick={() => step(-1)}><ChevronLeft className="h-5 w-5" /></ArrowBtn>
          <ArrowBtn label="Próximo" disabled={edges.end} onClick={() => step(1)}><ChevronRight className="h-5 w-5" /></ArrowBtn>
        </Reveal>
      </div>

      <ul
        ref={track}
        onScroll={update}
        className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:mt-16 lg:px-[max(3rem,calc((100vw-1320px)/2+3rem))] [&::-webkit-scrollbar]:hidden"
        aria-label="Lista de procedimentos"
      >
        {procedures.map((p, i) => (
          <Reveal as="li" key={p.id} delay={Math.min(i, 3) * 90} className="w-[80vw] max-w-[380px] shrink-0 snap-start sm:w-[44vw] lg:w-[29vw]">
            <article className="group flex h-full flex-col">
              <button onClick={() => setOpenId(p.id)} className="relative block overflow-hidden text-left" aria-label={`Conhecer ${p.name}`}>
                {p.image.src ? (
                  <Photo img={p.image} sizes="(min-width:1024px) 30vw, 80vw" className="aspect-[3/4] w-full transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-[1.04]" imgClassName="object-[50%_30%]" />
                ) : (
                  <TypePanel n={i + 1} name={p.name} />
                )}
                {p.image.src && <span className="absolute left-5 top-5 font-serif text-sm italic text-ivory">{String(i + 1).padStart(2, '0')}</span>}
                <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-ivory/90 text-cocoa opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 max-lg:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
              <div className="flex flex-1 flex-col pt-6">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">{p.kicker}</p>
                <h3 className="mt-3 font-serif text-[1.65rem] leading-tight text-cocoa">{p.name}</h3>
                <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-taupe">{p.summary}</p>
                <div className="mt-6 flex items-center gap-6 border-t border-line pt-5 text-[0.64rem] font-semibold uppercase tracking-[0.22em]">
                  <button onClick={() => setOpenId(p.id)} className="min-h-11 text-cocoa underline-offset-[6px] hover:underline">Conhecer</button>
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="min-h-11 content-center text-gold underline-offset-[6px] hover:underline">
                    Solicitar avaliação
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      <div className="wrap mt-10 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-cocoa/15" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 bg-cocoa transition-[width] duration-300" style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </div>
        <div className="flex gap-2 lg:hidden">
          <ArrowBtn label="Anterior" disabled={edges.start} onClick={() => step(-1)}><ChevronLeft className="h-5 w-5" /></ArrowBtn>
          <ArrowBtn label="Próximo" disabled={edges.end} onClick={() => step(1)}><ChevronRight className="h-5 w-5" /></ArrowBtn>
        </div>
      </div>

      <Modal open={!!current} onClose={close} label={current?.name ?? 'Procedimento'}>
        {current && <ProcedureDetail p={current} />}
      </Modal>
    </section>
  )
}

function ProcedureDetail({ p }: { p: Procedure }) {
  return (
    <>
      {p.image.src ? (
        <Photo img={p.image} sizes="640px" className="aspect-[16/11] w-full shrink-0" imgClassName="object-[50%_28%]" />
      ) : (
        <div className="h-24 shrink-0 bg-sand" aria-hidden="true" />
      )}
      <div className="flex flex-1 flex-col px-6 py-10 sm:px-12">
        <p className="eyebrow">{p.kicker}</p>
        <h3 className="display mt-5 text-4xl leading-tight text-cocoa sm:text-5xl">{p.name}</h3>
        <p className="mt-5 font-serif text-xl italic leading-snug text-gold">{p.summary}</p>
        <div className="mt-8 space-y-4 text-[0.98rem] leading-[1.85] text-taupe">
          {p.details.map((d, i) => <p key={i}>{d}</p>)}
        </div>
        <div className="mt-auto pt-12">
          <div className="border-t border-line pt-8">
            <p className="text-sm text-taupe">Agende uma avaliação para saber se este procedimento é indicado para você.</p>
            <Button href={links.whatsapp} icon={<WhatsApp />} arrow={false} className="mt-6 w-full">Agendar avaliação</Button>
            <p className="mt-6 text-[0.68rem] leading-relaxed text-taupe/80">
              {profile.name} · {profile.profession} · {profile.cro}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

function ArrowBtn({ children, label, onClick, disabled }: { children: React.ReactNode; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-full border border-cocoa/25 text-cocoa transition-all duration-500 hover:border-cocoa hover:bg-cocoa hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  )
}

/** Painel tipográfico usado enquanto o procedimento não tem fotografia própria. */
function TypePanel({ n, name }: { n: number; name: string }) {
  return (
    <div className="relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden bg-ivory p-7 transition-colors duration-700 group-hover:bg-champagne/60">
      <span aria-hidden="true" className="absolute inset-3 border border-cocoa/10" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-4 font-serif text-[13rem] italic leading-none text-champagne transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:-translate-y-2">
        {String(n).padStart(2, '0')}
      </span>
      <span className="relative text-[0.56rem] font-semibold uppercase tracking-[0.3em] text-gold">Dra. Vanessa Vanzela</span>
      <span className="relative max-w-[12rem] font-serif text-[2rem] leading-[1.05] text-cocoa">{name}</span>
    </div>
  )
}
