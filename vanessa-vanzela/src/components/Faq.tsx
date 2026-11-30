import { useState } from 'react'
import { faq } from '../content/site'
import { Plus } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Perguntas frequentes" title={['Dúvidas', 'frequentes.']} />
        </div>
        <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faq.map((item, i) => {
            const on = open === i
            return (
              <Reveal as="li" key={item.q} delay={i * 60} className="border-b border-line">
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
                  >
                    <span className={`font-serif text-[1.25rem] leading-snug transition-colors duration-500 sm:text-2xl ${on ? 'text-gold' : 'text-cocoa group-hover:text-gold'}`}>{item.q}</span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${on ? 'rotate-45 border-cocoa bg-cocoa text-ivory' : 'border-cocoa/25 text-cocoa'}`}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-lux)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-8 pr-14 text-[0.98rem] leading-[1.85] text-taupe">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
