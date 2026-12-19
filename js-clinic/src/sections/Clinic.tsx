import Picture from '../components/Picture'

const PILLARS = [
  { n: '01', t: 'Individualidade', d: 'Cada plano nasce da escuta e da análise das suas características únicas.' },
  { n: '02', t: 'Equilíbrio', d: 'Beleza e saúde caminham juntas, em busca de resultados harmoniosos.' },
  { n: '03', t: 'Naturalidade', d: 'Valorizar quem você é, sem excessos e com atenção a cada detalhe.' },
]

export default function Clinic() {
  return (
    <section id="clinica" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="container-lux grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-10">
          <p className="reveal eyebrow">A JS Clinic</p>
          <h2 className="reveal display mt-6 text-[2.5rem] uppercase sm:text-5xl lg:text-[3.3rem]">
            Mais que estética. <br />
            <em className="text-gold normal-case">Uma experiência de cuidado.</em>
          </h2>
          <p className="reveal mt-8 max-w-md text-[1.05rem] leading-relaxed text-espresso/75">
            A JS Clinic nasceu com o propósito de unir beleza, saúde, equilíbrio e naturalidade. Cada atendimento é pensado de forma individualizada, valorizando as características únicas de cada paciente e buscando resultados harmoniosos.
          </p>
          <ul className="mt-12 space-y-7">
            {PILLARS.map((p, i) => (
              <li key={p.n} className={`reveal reveal-d${i + 1} flex gap-6 border-t border-espresso/10 pt-6`}>
                <span className="font-serif text-lg text-gold">{p.n}</span>
                <div>
                  <p className="font-serif text-2xl">{p.t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-espresso/65">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Composição editorial */}
        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-12 gap-3 sm:gap-5">
            <figure className="reveal col-span-7 row-span-2">
              <div className="overflow-hidden rounded-t-[999px] rounded-b-2xl">
                <Picture name="recepcao" alt="Recepção da JS Clinic com logo dourada e poltronas claras" className="aspect-[3/5] w-full object-cover transition-transform duration-[1.6s] ease-lux hover:scale-[1.03]" />
              </div>
              <figcaption className="mt-3 text-[0.65rem] tracking-[0.28em] text-taupe uppercase">Recepção</figcaption>
            </figure>
            <figure className="reveal reveal-d1 col-span-5 mt-16 sm:mt-24">
              <div className="overflow-hidden rounded-2xl">
                <Picture name="sala-atendimento" alt="Sala de atendimento com janela ampla e vista de Belo Horizonte" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-lux hover:scale-[1.03]" />
              </div>
              <figcaption className="mt-3 text-[0.65rem] tracking-[0.28em] text-taupe uppercase">Atendimento</figcaption>
            </figure>
            <figure className="reveal reveal-d2 col-span-5">
              <div className="overflow-hidden rounded-2xl">
                <Picture name="lounge" alt="Detalhe de decoração com bandeja dourada e café" className="aspect-square w-full object-cover transition-transform duration-[1.6s] ease-lux hover:scale-[1.03]" />
              </div>
              <figcaption className="mt-3 text-[0.65rem] tracking-[0.28em] text-taupe uppercase">Detalhes</figcaption>
            </figure>
          </div>
          <p aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-6 hidden font-serif text-[9rem] leading-none font-light text-sand/80 italic lg:block">cuidado</p>
        </div>
      </div>
    </section>
  )
}
