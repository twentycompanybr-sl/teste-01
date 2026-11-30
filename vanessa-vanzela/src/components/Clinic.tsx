import { clinic, profile } from '../content/site'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Clinic() {
  return (
    <section aria-labelledby="clinica-titulo" className="bg-sand py-24 sm:py-32 lg:py-40">
      <div className="wrap">
        <div id="clinica-titulo" className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={profile.clinic} title={['Um espaço', 'pensado para você.']} />
          </div>
          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-[1.85] text-taupe">
              Cada detalhe do ambiente foi pensado para que a sua experiência seja tranquila, do primeiro contato ao pós-atendimento.
            </p>
          </Reveal>
        </div>

        <ul className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:mt-20 [&::-webkit-scrollbar]:hidden">
          {clinic.photos.map((img, i) => (
            <Reveal as="li" variant="image" key={img.slot} delay={i * 130} className={`w-[72vw] shrink-0 snap-start sm:w-auto ${i === 1 ? 'sm:translate-y-12' : ''}`}>
              <Photo img={img} sizes="(min-width:640px) 33vw, 72vw" className="aspect-[4/5] w-full" />
            </Reveal>
          ))}
        </ul>

        <ul className="mt-20 grid gap-px overflow-hidden border border-line bg-line sm:mt-28 sm:grid-cols-2 lg:grid-cols-5">
          {clinic.values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 80} className="bg-sand p-7 lg:p-8">
              <span className="font-serif text-sm italic text-gold">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-[1.35rem] leading-tight text-cocoa">{v.title}</h3>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-taupe">{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
