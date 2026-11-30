import { useCallback, useMemo, useState } from 'react'
import { links, resultCategories, results, resultsDisclaimer, type ResultCase, type ResultCategory } from '../content/site'
import { BeforeAfter } from './BeforeAfter'
import { Button } from './Button'
import { ChevronLeft, ChevronRight, Expand, WhatsApp } from './Icons'
import { Modal } from './Modal'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Filter = 'Todos' | ResultCategory

/** Molduras exibidas enquanto não houver fotografias autorizadas. */
const placeholders: ResultCase[] = resultCategories.map((c) => ({
  category: c,
  title: c,
  before: { alt: `${c}: antes`, slot: 'Antes · foto autorizada' },
  after: { alt: `${c}: depois`, slot: 'Depois · foto autorizada' },
  authorized: true,
}))

export function Results() {
  const published = results.filter((r) => r.authorized && r.before.src && r.after.src)
  const cases = published.length ? published : placeholders
  const [filter, setFilter] = useState<Filter>('Todos')
  const [open, setOpen] = useState<number | null>(null)

  const visible = useMemo(() => (filter === 'Todos' ? cases : cases.filter((c) => c.category === filter)), [cases, filter])
  const tabs: Filter[] = ['Todos', ...resultCategories]

  const close = useCallback(() => setOpen(null), [])
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length])
  const onKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'PageDown') go(1)
    if (e.key === 'PageUp') go(-1)
  }, [go])
  const current = open !== null ? visible[open] : null

  return (
    <section id="resultados" className="relative bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="wrap">
        <SectionHeading
          align="center"
          eyebrow="Antes e depois"
          title={['Resultados que valorizam', 'a sua beleza.']}
          subtitle="Conheça alguns dos resultados dos tratamentos realizados. Arraste a linha sobre cada foto para comparar."
        />

        <Reveal delay={200} className="-mx-5 mt-12 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <div role="tablist" aria-label="Categorias de resultados" className="mx-auto flex w-max gap-1 border border-line bg-white/60 p-1">
            {tabs.map((t) => {
              const on = filter === t
              return (
                <button
                  key={t}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(t)}
                  className={`min-h-11 whitespace-nowrap px-4 text-[0.62rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 sm:px-6 ${
                    on ? 'bg-cocoa text-ivory' : 'text-taupe hover:text-cocoa'
                  }`}
                >
                  {t}
                </button>
              )
            })}
          </div>
        </Reveal>

        {visible.length ? (
          <ul key={filter} className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {visible.map((c, i) => (
              <li key={`${c.title}-${i}`} className="animate-[rise_.8s_var(--ease-lux)_both]" style={{ animationDelay: `${i * 70}ms` }}>
                <figure>
                  <div className="group relative">
                    <BeforeAfter before={c.before} after={c.after} focus={c.focus} className="aspect-[4/5] w-full" />
                    <button
                      onClick={() => setOpen(i)}
                      aria-label={`Ampliar: ${c.title}`}
                      className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-ivory/85 text-cocoa backdrop-blur transition-all duration-500 hover:bg-ivory"
                    >
                      <Expand className="h-4 w-4" />
                    </button>
                  </div>
                  <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-4">
                    <span className="font-serif text-xl text-cocoa">{c.title}</span>
                    <span className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-gold">{c.category}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mx-auto mt-16 max-w-md text-center font-serif text-xl italic text-taupe">Em breve, novos resultados nesta categoria.</p>
        )}

        <Reveal className="mx-auto mt-16 flex max-w-3xl flex-col items-center gap-8 text-center">
          <p className="text-[0.72rem] leading-relaxed text-taupe/90">{resultsDisclaimer}</p>
          <Button href={links.whatsapp} icon={<WhatsApp />} arrow={false}>Agendar minha avaliação</Button>
        </Reveal>
      </div>

      <Modal open={!!current} onClose={close} label={current ? `Resultado: ${current.title}` : 'Resultado'} variant="stage" onKey={onKey}>
        {current && (
          <div className="mx-auto flex max-w-[min(560px,calc((100svh-180px)*0.8))] flex-col">
            <BeforeAfter key={open} before={current.before} after={current.after} focus={current.focus} sizes="560px" className="aspect-[4/5] w-full" />
            <div className="mt-5 flex items-center justify-between gap-4 text-ivory">
              <button onClick={() => go(-1)} aria-label="Resultado anterior" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 hover:bg-ivory/10">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <p className="text-center">
                <span className="block font-serif text-xl">{current.title}</span>
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-gold-soft">
                  {current.category} · {(open ?? 0) + 1}/{visible.length}
                </span>
              </p>
              <button onClick={() => go(1)} aria-label="Próximo resultado" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 hover:bg-ivory/10">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
