import { Img } from '../components/Img';
import { Reveal } from '../components/Reveal';
import { Container, CtaSection, DemoNote, Eyebrow, PageHero } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';
import { site } from '../config/site';
import { photos } from '../data/images';

const pillars = [
  { title: 'Qualidade', text: 'Materiais, flores e acabamentos escolhidos com critério, para que o resultado esteja à altura do momento.' },
  { title: 'Personalização', text: 'Nenhum projeto é repetido. Cada decoração nasce do estilo, da história e dos desejos de quem celebra.' },
  { title: 'Sensibilidade artística', text: 'Composição, proporção, cor e luz pensadas como um todo, com o olhar de quem vive a decoração há anos.' },
  { title: 'Compromisso', text: 'Cuidado e responsabilidade em cada etapa, do primeiro contato até a montagem do grande dia.' },
];

export default function About() {
  return (
    <>
      <Seo meta={pages.sobre} />
      <PageHero
        photo={photos.centroDeMesa}
        eyebrow="Sobre nós"
        title={<>Mais do que decorar ambientes, <em className="text-champagne-light">realizamos sonhos.</em></>}
        intro={`${site.yearsOfExperience} anos de trajetória dedicados a criar cenários para os momentos mais importantes da vida.`}
      />

      {/* HISTÓRIA */}
      <section className="bg-offwhite py-24 sm:py-32 lg:py-40">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal><Eyebrow>Nossa história</Eyebrow></Reveal>
              <Reveal delay={100}>
                <p className="mt-7 font-serif text-[2rem] font-light leading-[1.15] text-petroleo sm:text-[2.6rem]">
                  Uma trajetória feita de <em className="text-champagne-dark">celebrações</em>, encontros e histórias que merecem ser lembradas.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="space-y-7 text-[0.98rem] leading-[1.9] text-grafite-soft lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p>
                <span className="float-left mr-3 mt-1 font-serif text-[4.4rem] leading-[0.8] text-petroleo">A</span>
                {site.name} existe para transformar espaços em cenários que emocionam. Há {site.yearsOfExperience} anos, nos dedicamos à decoração de
                eventos com um propósito claro: traduzir em ambientes os sonhos, as histórias e a personalidade de cada cliente.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Ao longo dessa trajetória, cada celebração reforçou algo essencial: não existem dois eventos iguais. Casamentos, cerimônias, festas de
                15 anos e outros momentos especiais pedem olhares diferentes — e é esse olhar atento e sensível que orienta o nosso trabalho.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Acreditamos que a decoração é parte da memória de um evento. Por isso, conduzimos cada projeto com cuidado, escuta e respeito pelo
                que aquele dia representa, buscando um resultado elegante, harmonioso e verdadeiramente pessoal.
              </p>
            </Reveal>
          </div>
        </Container>

        <Container className="mt-20 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-28 lg:grid-cols-12 lg:gap-6">
          <Reveal variant="image" className="col-span-1 lg:col-span-3 lg:mt-24">
            <div className="aspect-[3/4] overflow-hidden"><Img photo={photos.aliancasPeonias} cover sizes="(min-width:1024px) 25vw, 50vw" /></div>
          </Reveal>
          <Reveal variant="image" delay={120} className="col-span-1 lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden lg:aspect-[4/5]"><Img photo={photos.gazebo} cover sizes="(min-width:1024px) 42vw, 50vw" /></div>
          </Reveal>
          <Reveal variant="image" delay={240} className="col-span-2 lg:col-span-4 lg:mt-40">
            <div className="aspect-[16/10] overflow-hidden lg:aspect-[3/4]"><Img photo={photos.doces} cover sizes="(min-width:1024px) 33vw, 100vw" /></div>
          </Reveal>
        </Container>
        <Container className="mt-8">
          <DemoNote>Fotografias ilustrativas nesta demonstração.</DemoNote>
        </Container>
      </section>

      {/* 15 ANOS */}
      <section className="relative overflow-hidden bg-linen py-24 sm:py-32">
        <Container className="relative grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-7">
            <div className="flex items-end gap-4 sm:gap-6">
              <span
                className="font-serif font-light leading-[0.78] text-petroleo"
                style={{ fontSize: 'clamp(11rem, 38vw, 24rem)' }}
                aria-hidden
              >
                {site.yearsOfExperience}
              </span>
              <span className="mb-4 flex flex-col sm:mb-8" aria-hidden>
                <span className="font-serif text-4xl italic text-champagne-dark sm:text-6xl">anos</span>
                <span className="mt-3 h-px w-16 bg-champagne sm:w-24" />
              </span>
            </div>
            <h2 className="sr-only">{site.yearsOfExperience} anos de experiência em decoração de eventos</h2>
          </Reveal>
          <div className="lg:col-span-5">
            <Reveal delay={150}>
              <p className="font-serif text-[1.9rem] font-light leading-[1.2] text-petroleo sm:text-[2.3rem]">
                de histórias celebradas, de cenários criados com dedicação e de detalhes pensados para emocionar.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-[0.62rem] uppercase tracking-label text-grafite-soft">
                {['Casamentos', 'Cerimônias', 'XV anos', 'Buquês', 'Eventos especiais'].map((t) => (
                  <li key={t} className="group flex items-center gap-5">
                    {t}
                    <span className="h-1 w-1 rounded-full bg-champagne group-last:hidden" aria-hidden />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* COMPROMISSO */}
      <section className="bg-petroleo py-24 text-offwhite sm:py-32 lg:py-40">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal><Eyebrow light>Nosso compromisso</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] sm:text-5xl">
                  Qualidade e personalização em <em className="text-champagne-light">cada projeto</em>.
                </h2>
              </Reveal>
            </div>
          </div>
          <ul className="mt-16 grid gap-y-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 100} className="border-t border-champagne/40 pt-7">
                <span className="text-[0.62rem] tracking-label text-champagne">0{i + 1}</span>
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
              <h2 className="mx-auto mt-6 max-w-2xl font-serif text-[2.2rem] font-light leading-[1.08] text-petroleo sm:text-5xl">
                O cuidado que se vê <em className="text-champagne-dark">de perto</em>.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {[photos.maosBuque, photos.buqueColorido, photos.mesaPosta, photos.aliancas].map((ph, i) => (
              <Reveal key={ph.file} variant="image" delay={i * 90} className={i % 2 ? 'lg:mt-16' : ''}>
                <div className="group aspect-[3/4] overflow-hidden">
                  <Img photo={ph} cover sizes="(min-width:1024px) 25vw, 50vw" className="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.05]" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection photo={photos.salaoBanquete} />
    </>
  );
}
