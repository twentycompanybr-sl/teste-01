import { about, links, photos } from '../content/site'
import { Button } from './Button'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="sobre" className="relative bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="wrap grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* fotografias */}
        <div className="relative lg:col-span-5 lg:col-start-1">
          <Reveal variant="image">
            <Photo img={photos.about} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] w-[86%] sm:w-[78%] lg:w-full" />
          </Reveal>
          {photos.aboutDetail.src && (
            <Reveal variant="image" delay={250} className="absolute -bottom-10 right-0 w-[42%] border-[6px] border-ivory sm:-bottom-12 lg:-right-14 lg:w-[46%]">
              <Photo img={photos.aboutDetail} sizes="25vw" className="aspect-square w-full" />
            </Reveal>
          )}
          <span aria-hidden="true" className="absolute -left-5 -top-5 hidden h-28 w-28 border-l border-t border-gold/50 sm:block lg:-left-8 lg:-top-8" />
        </div>

        {/* texto */}
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-8 space-y-5 text-[1rem] leading-[1.85] text-taupe">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={200 + i * 80}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <ul className="mt-12 border-t border-line">
            {about.credentials.map((c, i) => (
              <Reveal as="li" key={c.label} delay={i * 90} className="flex items-baseline gap-5 border-b border-line py-5">
                <span className="font-serif text-sm italic text-gold">0{i + 1}</span>
                <span className="flex-1 text-[0.95rem] font-medium text-cocoa">{c.label}</span>
                <span className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-taupe sm:block">{c.detail}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-3xl italic text-cocoa/80">{about.signature}</p>
            <Button href={links.whatsapp} variant="outline">Agendar avaliação</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
