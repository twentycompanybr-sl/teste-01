import { ButtonLink, TextLink } from '../components/Button';
import { Img } from '../components/Img';
import { Reveal } from '../components/Reveal';
import { Container, CtaSection, DemoNote, Eyebrow, PageHero } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';
import { photos } from '../data/images';
import { services } from '../data/services';

const steps = [
  { title: 'Conte sobre o seu evento', text: 'Preencha o formulário com a data, o local, o número de convidados e o que você imagina para a decoração.' },
  { title: 'Receba nosso retorno', text: 'Sua solicitação chega organizada ao nosso WhatsApp comercial, e retornamos para dar continuidade ao atendimento.' },
  { title: 'Vamos criar juntos', text: 'Conversamos sobre estilo, referências e detalhes para desenvolver uma proposta feita sob medida para você.' },
];

export default function Services() {
  return (
    <>
      <Seo meta={pages.servicos} />
      <PageHero
        photo={photos.mesasArranjos}
        eyebrow="Serviços"
        title={<>Decorações pensadas para <em className="text-champagne-light">cada celebração</em>.</>}
        intro="Da cerimônia à recepção, dos buquês aos grandes cenários: projetos personalizados para casamentos, festas de 15 anos e eventos especiais."
      />

      {/* Índice */}
      <nav aria-label="Serviços" className="border-b border-petroleo/10 bg-offwhite">
        <Container className="!px-0 sm:!px-8 lg:!px-12">
          <ul className="no-scrollbar flex gap-8 overflow-x-auto px-5 py-5 sm:justify-center sm:px-0 lg:gap-12">
            {services.map((s, i) => (
              <li key={s.slug} className="shrink-0">
                <a href={`#${s.slug}`} className="group flex items-baseline gap-2 py-2 text-[0.66rem] font-medium uppercase tracking-wide2 text-grafite-soft transition-colors hover:text-petroleo">
                  <span className="text-champagne-dark">0{i + 1}</span>
                  {s.title.replace('Decoração de ', '').replace(/^./, (c) => c.toUpperCase())}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <section className="bg-offwhite py-20 sm:py-28 lg:py-32">
        <Container className="space-y-24 sm:space-y-32 lg:space-y-44">
          {services.map((s, i) => {
            const reverse = i % 2 === 1;
            return (
              <article id={s.slug} key={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-10">
                <Reveal variant="image" className={`relative lg:col-span-6 ${reverse ? 'lg:order-2 lg:col-start-7' : ''}`}>
                  <div className="group aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
                    <Img photo={s.photo} cover sizes="(min-width:1024px) 50vw, 100vw" className="transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.04]" />
                  </div>
                  <span
                    className={`absolute -bottom-8 font-serif text-[6.5rem] font-light leading-none text-champagne sm:text-[8rem] ${reverse ? 'left-4 lg:-left-10' : 'right-4 lg:-right-10'}`}
                    aria-hidden
                  >
                    0{i + 1}
                  </span>
                </Reveal>
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}>
                  <Reveal><Eyebrow>{s.kicker}</Eyebrow></Reveal>
                  <Reveal delay={100}>
                    <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] text-petroleo sm:text-5xl">{s.title}</h2>
                  </Reveal>
                  <Reveal delay={200}>
                    <p className="mt-6 text-[0.97rem] leading-[1.9] text-grafite-soft">{s.description}</p>
                  </Reveal>
                  <Reveal delay={300} className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                    <ButtonLink to={`/contato?evento=${s.slug}`} variant="petroleo" arrow>Solicitar orçamento</ButtonLink>
                    {s.portfolioCategory && <TextLink to={`/portfolio?categoria=${s.portfolioCategory}`}>Ver trabalhos</TextLink>}
                  </Reveal>
                </div>
              </article>
            );
          })}
        </Container>
        <Container className="mt-16">
          <DemoNote>Fotografias ilustrativas nesta demonstração.</DemoNote>
        </Container>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-linen py-24 sm:py-32">
        <Container>
          <div className="max-w-2xl">
            <Reveal><Eyebrow>Orçamento</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] text-petroleo sm:text-5xl">
                Como solicitar o seu <em className="text-champagne-dark">orçamento</em>.
              </h2>
            </Reveal>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 120} className="relative border-t border-petroleo/20 pt-8">
                <span className="absolute -top-px left-0 h-px w-14 bg-champagne" aria-hidden />
                <span className="font-serif text-5xl font-light text-champagne-dark">0{i + 1}</span>
                <h3 className="mt-5 font-serif text-[1.6rem] leading-tight text-petroleo">{st.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-[1.8] text-grafite-soft">{st.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14">
            <ButtonLink to="/contato" variant="petroleo" arrow className="w-full sm:w-auto">Solicitar orçamento</ButtonLink>
          </Reveal>
        </Container>
      </section>

      <CtaSection photo={photos.centroDeMesa} />
    </>
  );
}
