import { useCallback, useEffect, useRef, useState } from 'react'
import { links, testimonials } from '../content/site'
import { Button } from './Button'
import { ChevronLeft, ChevronRight, Quote } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)

  const onScroll = useCallback(() => {
    const el = track.current
    if (!el) return
    const items = Array.from(el.children) as HTMLElement[]
    const left = el.scrollLeft + el.clientWidth * 0.35
    let i = 0
    items.forEach((it, n) => { if (it.offsetLeft - el.offsetLeft <= left) i = n })
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) i = items.length - 1
    setIndex(i)
  }, [])

  useEffect(() => { onScroll() }, [onScroll])

  const goTo = (i: number) => {
    const el = track.current
    const item = el?.children[i] as HTMLElement | undefined
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  return (
    <section id="depoimentos" className="overflow-hidden bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="wrap">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Depoimentos" title={['A confiança de quem', 'já viveu a experiência.']} />
          {testimonials.length > 1 && (
            <Reveal className={`flex gap-2 ${testimonials.length <= 3 ? 'lg:hidden' : ''}`}>
              <Nav label="Depoimento anterior" disabled={index === 0} onClick={() => goTo(index - 1)}><ChevronLeft className="h-5 w-5" /></Nav>
              <Nav label="Próximo depoimento" disabled={index >= testimonials.length - 1} onClick={() => goTo(index + 1)}><ChevronRight className="h-5 w-5" /></Nav>
            </Reveal>
          )}
        </div>

        {testimonials.length ? (
          <>
            <ul
              ref={track}
              onScroll={onScroll}
              aria-label="Depoimentos de pacientes"
              className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-20 lg:gap-6 lg:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {testimonials.map((t, i) => (
                <Reveal as="li" key={i} delay={Math.min(i, 2) * 100} className="w-[86vw] max-w-[520px] shrink-0 snap-start lg:w-[calc((100%-3rem)/3)] lg:max-w-none">
                  <figure className="flex h-full flex-col border border-line bg-white/70 p-8 sm:p-10">
                    <Quote className="h-6 w-8 text-champagne-deep" />
                    <blockquote className="mt-7 flex-1 font-serif text-[1.22rem] leading-[1.55] text-cocoa">“{t.text}”</blockquote>
                    <figcaption className="mt-9 flex items-center gap-4 border-t border-line pt-6">
                      {t.photo ? (
                        <img src={t.photo} alt="" className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                      ) : (
                        <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-sand font-serif italic text-gold">
                          {t.name.match(/[A-Z]/g)?.slice(0, 2).join('') || 'P'}
                        </span>
                      )}
                      <span>
                        <span className="block text-sm font-semibold text-cocoa">{t.name}</span>
                        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-taupe">
                          {[t.source && `via ${t.source}`, t.date].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
            {testimonials.length > 1 && (
              <div className="mt-8 flex justify-center gap-2 lg:hidden">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => goTo(i)} aria-label={`Ir para o depoimento ${i + 1}`} className="grid h-11 w-8 place-items-center">
                    <span className={`block h-px transition-all duration-500 ${i === index ? 'w-7 bg-cocoa' : 'w-3 bg-cocoa/25'}`} />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <Reveal className="mt-14 border border-line bg-white/60 p-10 text-center sm:p-16">
            <Quote className="mx-auto h-6 w-8 text-champagne-deep" />
            <p className="mx-auto mt-6 max-w-lg font-serif text-2xl italic leading-snug text-cocoa">Os relatos de pacientes serão publicados aqui, sempre com autorização.</p>
          </Reveal>
        )}

        {/* espaço preparado para integração futura com as avaliações do Google */}
        <Reveal className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-line pt-10 sm:flex-row">
          <p className="max-w-md text-center text-sm leading-relaxed text-taupe sm:text-left">
            Depoimentos publicados com autorização. Veja também as avaliações de pacientes no Google.
          </p>
          <Button href={links.googleReviews} variant="outline">Avaliações no Google</Button>
        </Reveal>
      </div>
    </section>
  )
}

function Nav({ children, label, onClick, disabled }: { children: React.ReactNode; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} className="grid h-12 w-12 place-items-center rounded-full border border-cocoa/25 text-cocoa transition-all duration-500 hover:border-cocoa hover:bg-cocoa hover:text-ivory disabled:pointer-events-none disabled:opacity-30">
      {children}
    </button>
  )
}
