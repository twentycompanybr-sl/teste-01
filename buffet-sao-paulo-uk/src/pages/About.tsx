import { Img } from '../components/Img';
import { Reveal } from '../components/Reveal';
import { Container, CtaSection, DemoNote, Eyebrow, PageHero } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';
import { site } from '../config/site';
import { photos } from '../data/images';

const pillars = [
  { title: 'Sabor', text: 'Receitas preparadas com cuidado, para que cada prato tenha o sabor que a sua festa merece.' },
  { title: 'Personalização', text: 'O cardápio é montado de acordo com a ocasião, o número de convidados e o gosto de quem celebra.' },
  { title: 'Apresentação', text: 'Uma mesa bonita também faz parte da experiência. Cada detalhe da montagem é pensado com atenção.' },
  { title: 'Serviço', text: 'Atendimento profissional e organizado, do primeiro contato até o fim do evento.' },
];

export default function About() {
  return (
    <>
      <Seo meta={pages.sobre} />
      <PageHero
        photo={photos.jantarAmigos}
        eyebrow="Sobre nós"
        title={<>Mais do que um buffet, <em className="text-accent-light">uma experiência à mesa.</em></>}
        intro="Gastronomia para eventos, com menu personalizado e serviço de catering profissional."
      />

      {/* HISTÓRIA */}
      <section className="bg-offwhite py-24 sm:py-32 lg:py-40">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal><Eyebrow>Quem somos</Eyebrow></Reveal>
              <Reveal delay={100}>
                <p className="mt-7 font-serif text-[2rem] font-light leading-[1.15] text-ink sm:text-[2.6rem]">
                  O sabor do Brasil servido com <em className="text-accent-dark">cuidado</em> em cada ocasião.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="space-y-7 text-[0.98rem] leading-[1.9] text-grafite-soft lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p>
                <span className="float-left mr-3 mt-1 font-serif text-[4.4rem] leading-[0.8] text-ink">O</span>
                {site.name} oferece buffet sob medida para cada ocasião, com serviço de catering profissional. Aniversários, casamentos,
                eventos corporativos e festas particulares ganham um cardápio pensado especialmente para cada celebração.
              </p>
            </Reveal>
            <Reveal>
              <p>
                No nosso menu estão os salgados, os pratos, os bolos e as sobremesas que fazem parte de toda boa festa brasileira — além de
                hampers para presentear quem você gosta.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Acreditamos que a comida é uma das memórias mais marcantes de um evento. Por isso, cuidamos de cada etapa, do planejamento do menu
                à apresentação da mesa, para que você e os seus convidados aproveitem cada momento.
              </p>
            </Reveal>
          </div>
        </Container>

        <Container className="mt-20 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-28 lg:grid-cols-12 lg:gap-6">
          <Reveal variant="image" className="col-span-1 lg:col-span-3 lg:mt-24">
            <div className="aspect-[3/4] overflow-hidden"><Img photo={photos.bruschettas} cover sizes="(min-width:1024px) 25vw, 50vw" /></div>
          </Reveal>
          <Reveal variant="image" delay={120} className="col-span-1 lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden lg:aspect-[4/5]"><Img photo={photos.chef} cover sizes="(min-width:1024px) 42vw, 50vw" /></div>
          </Reveal>
          <Reveal variant="image" delay={240} className="col-span-2 lg:col-span-4 lg:mt-40">
            <div className="aspect-[16/10] overflow-hidden lg:aspect-[3/4]"><Img photo={photos.cupcakes} cover sizes="(min-width:1024px) 33vw, 100vw" /></div>
          </Reveal>
        </Container>
        <Container className="mt-8">
          <DemoNote>Fotografias ilustrativas nesta demonstração.</DemoNote>
        </Container>
      </section>

      {/* SOB MEDIDA — composição tipográfica */}
      <section className="relative overflow-hidden bg-linen py-24 sm:py-32">
        <Container className="relative grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-7">
            <h2 className="font-serif font-light leading-[0.85] text-ink" style={{ fontSize: 'clamp(4.6rem, 17vw, 11rem)' }}>
              Sob <em className="text-accent-dark">medida</em>
            </h2>
            <span className="mt-6 block h-px w-24 bg-accent" aria-hidden />
          </Reveal>
          <div className="lg:col-span-5">
            <Reveal delay={150}>
              <p className="font-serif text-[1.9rem] font-light leading-[1.2] text-ink sm:text-[2.3rem]">
                Cada menu é pensado para a sua ocasião, os seus convidados e o seu gosto.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-[0.62rem] uppercase tracking-label text-grafite-soft">
                {['Salgados', 'Pratos', 'Bolos', 'Sobremesas', 'Hampers'].map((t) => (
                  <li key={t} className="group flex items-center gap-5">
                    {t}
                    <span className="h-1 w-1 rounded-full bg-accent group-last:hidden" aria-hidden />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* COMPROMISSO */}
      <section className="bg-ink py-24 text-offwhite sm:py-32 lg:py-40">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal><Eyebrow light>Nosso compromisso</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] sm:text-5xl">
                  Sabor e cuidado em <em className="text-accent-light">cada evento</em>.
                </h2>
              </Reveal>
            </div>
          </div>
          <ul className="mt-16 grid gap-y-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 100} className="border-t border-accent/50 pt-7">
                <span className="text-[0.62rem] tracking-label text-accent-light">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-[1.65rem] leading-tight">{p.title}</h3>
                <p className="mt-4 text-[0.9rem] leading-[1.8] text-offwhite/70">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* DETALHES */}
      <section className="bg-offwhite py-24 sm:py-32">
        <Container>
          <div className="text-center">
            <Reveal><Eyebrow className="justify-center">Detalhes</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mx-auto mt-6 max-w-2xl font-serif text-[2.2rem] font-light leading-[1.08] text-ink sm:text-5xl">
                O cuidado que se vê <em className="text-accent-dark">no prato</em>.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {[photos.carneFatiada, photos.tortinhasFrutas, photos.pasteis, photos.coquetel].map((ph, i) => (
              <Reveal key={ph.file} variant="image" delay={i * 90} className={i % 2 ? 'lg:mt-16' : ''}>
                <div className="group aspect-[3/4] overflow-hidden">
                  <Img photo={ph} cover sizes="(min-width:1024px) 25vw, 50vw" className="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.05]" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection photo={photos.banquete} />
    </>
  );
}
