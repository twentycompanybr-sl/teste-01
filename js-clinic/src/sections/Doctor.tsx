import { Link } from 'react-router-dom'
import Picture from '../components/Picture'
import { DOCTOR } from '../data/content'
import { site } from '../config/site'

const LISTS: { key: keyof typeof DOCTOR; label: string }[] = [
  { key: 'education', label: 'Formação acadêmica' },
  { key: 'specializations', label: 'Especializações' },
  { key: 'qualifications', label: 'Qualificações' },
]

export default function Doctor() {
  const filled = LISTS.filter((l) => DOCTOR[l.key].length > 0)
  return (
    <section id="dra-josiane" className="overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="container-lux grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-6">
          <div className="reveal relative mr-10 sm:mr-24">
            <div className="absolute -top-5 -left-5 h-full w-full rounded-t-[999px] rounded-b-2xl border border-gold/40" />
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl">
              <Picture name="dra-josiane-retrato" alt="Retrato da Dra. Josiane Sales" sizes="(max-width: 1024px) 85vw, 45vw" className="aspect-[4/5] w-full object-cover object-top" />
            </div>
          </div>
          <div className="reveal reveal-d2 absolute right-0 -bottom-10 w-[42%] overflow-hidden rounded-2xl border-[6px] border-ivory shadow-[0_30px_60px_-25px_rgba(38,26,20,.45)] sm:-bottom-12">
            <Picture name="dra-josiane-cirurgia-dentista" alt="Dra. Josiane Sales com jaleco de cirurgiã-dentista" sizes="25vw" className="aspect-[3/4] w-full object-cover object-top" />
          </div>
        </div>

        <div className="pt-8 lg:col-span-6 lg:pt-0 lg:pl-6">
          <p className="reveal eyebrow">{site.doctor}</p>
          <h2 className="reveal display mt-6 text-[2.35rem] uppercase sm:text-5xl lg:text-[3.1rem]">
            Por trás de cada detalhe, <em className="text-gold normal-case">uma profissional dedicada.</em>
          </h2>
          <p className="reveal mt-8 text-[1.08rem] leading-relaxed text-espresso/75">
            Um atendimento que une conhecimento, cuidado e atenção aos detalhes. Na JS Clinic, cada paciente recebe uma abordagem individualizada, com foco em segurança, equilíbrio e naturalidade.
          </p>
          {DOCTOR.bio.map((b) => (<p key={b} className="reveal mt-5 leading-relaxed text-espresso/70">{b}</p>))}

          <dl className="reveal mt-10 grid gap-px overflow-hidden rounded-2xl border border-espresso/10 bg-espresso/10 sm:grid-cols-2">
            <div className="bg-ivory p-6">
              <dt className="text-[0.62rem] tracking-[0.3em] text-gold uppercase">Atuação</dt>
              <dd className="mt-2 font-serif text-2xl">{site.role}</dd>
            </div>
            <div className="bg-ivory p-6">
              <dt className="text-[0.62rem] tracking-[0.3em] text-gold uppercase">Áreas</dt>
              <dd className="mt-2 font-serif text-2xl">Estética facial e do sorriso</dd>
            </div>
            {filled.map((l) => (
              <div key={l.key} className="bg-ivory p-6 sm:col-span-2">
                <dt className="text-[0.62rem] tracking-[0.3em] text-gold uppercase">{l.label}</dt>
                <dd className="mt-3 space-y-1.5 text-sm text-espresso/75">{DOCTOR[l.key].map((x) => (<p key={x}>{x}</p>))}</dd>
              </div>
            ))}
          </dl>

          <div className="reveal mt-10">
            <Link to="/#agendar" className="btn-line-dark">Agende com a Dra. Josiane</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
