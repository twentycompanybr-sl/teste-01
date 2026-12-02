import { Link } from 'react-router-dom';
import { ButtonLink, TextLink } from '../components/Button';
import { ArrowRight } from '../components/Icons';
import { Img } from '../components/Img';
import { Logo } from '../components/Logo';
import { Reveal } from '../components/Reveal';
import { Container, CtaSection, DemoNote, Eyebrow } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';
import { site } from '../config/site';
import type { CategorySlug } from '../data/categories';
import { photos, type Photo } from '../data/images';

const highlights: { slug: CategorySlug; title: string; photo: Photo }[] = [
  { slug: 'casamentos', title: 'Casamentos', photo: photos.mesaLonga },
  { slug: 'cerimonias', title: 'Cerimônias', photo: photos.gazebo },
  { slug: 'xv-anos', title: 'Festas de 15 anos', photo: photos.palco },
  { slug: 'buques', title: 'Buquês', photo: photos.buquePessego },
];

const differentials = [
  {
    title: `${site.yearsOfExperience} anos de experiência`,
    text: 'Uma trajetória construída celebração após celebração, que traz segurança e repertório para conduzir cada projeto.',
  },
  {
    title: 'Atendimento personalizado',
    text: 'Ouvimos a sua história, entendemos o seu estilo e desenhamos uma proposta feita exclusivamente para você.',
  },
  {
    title: 'Atenção aos detalhes',
    text: 'Flores, tecidos, iluminação e composição em harmonia — porque cada detalhe faz parte da experiência.',
  },
  {
    title: 'Pensadas para cada celebração',
    text: 'Casamentos, cerimônias, festas de 15 anos e eventos especiais, cada um com a sua própria identidade.',
  },
];

export default function Home() {
  return (
    <>
      <Seo meta={pages.home} />

      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-petroleo-deep text-offwhite sm:items-center">
        <div className="absolute inset-0 animate-heroZoom">
          <Img photo={photos.heroSalao} cover priority sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-grafite/55 via-petroleo-deep/60 to-petroleo-deep/95 sm:bg-gradient-to-r sm:from-petroleo-deep/85 sm:via-petroleo-deep/45 sm:to-grafite/10" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-petroleo-deep/70 to-transparent" aria-hidden />

        <Container className="relative pb-28 pt-36 sm:pb-24">
          <div className="max-w-3xl">
            <Reveal>
              <Logo size="xl" className="-ml-1" />
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow light className="mt-8"><span className="hidden sm:inline">{site.name} ·&nbsp;</span>Decoração de eventos</Eyebrow>
            </Reveal>
            <Reveal delay={200}>
              <h1 className="mt-6 font-serif text-[2.9rem] font-light leading-[1] sm:text-7xl lg:text-[5.6rem]">
                Transformando sonhos em <em className="font-normal text-champagne-light">cenários</em> inesquecíveis.
              </h1>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-7 max-w-lg text-[0.98rem] leading-relaxed text-offwhite/85 sm:text-[1.05rem]">
                Há {site.yearsOfExperience} anos criando ambientes únicos para celebrar histórias, emoções e momentos especiais.
              </p>
            </Reveal>
            <Reveal delay={440} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <ButtonLink to="/portfolio" variant="champagne" arrow>Conheça nossos trabalhos</ButtonLink>
              <ButtonLink to="/contato" variant="outline-light">Solicite seu orçamento</ButtonLink>
            </Reveal>
          </div>
        </Container>

        <div className="absolute bottom-8 right-6 hidden flex-col items-center gap-3 text-offwhite/70 sm:right-10 sm:flex" aria-hidden>
          <span className="text-[0.58rem] uppercase tracking-label [writing-mode:vertical-rl]">Role</span>
          <span className="relative h-16 w-px overflow-hidden bg-offwhite/20">
            <span className="absolute inset-0 animate-scrollLine bg-champagne" />
          </span>
        </div>
      </section>

      {/* APRESENTAÇÃO */}
      <section className="overflow-hidden bg-offwhite py-24 sm:py-32 lg:py-40">
        <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal><Eyebrow>Sobre a {site.name}</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-serif text-[2.4rem] font-light leading-[1.05] text-petroleo sm:text-5xl lg:text-[3.6rem]">
                {site.yearsOfExperience} anos dedicados à arte de <em className="text-champagne-dark">celebrar</em>.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 text-[0.95rem] leading-[1.85] text-grafite-soft">
                Cada evento carrega uma história única. Há {site.yearsOfExperience} anos, a {site.name} se dedica a traduzir essas histórias em
                ambientes sofisticados, acolhedores e cheios de significado — com sensibilidade artística, cuidado em cada etapa e o compromisso de
                tornar real aquilo que foi sonhado.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-9">
              <TextLink to="/sobre">Conheça nossa história</TextLink>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <Reveal variant="image" className="relative ml-auto w-[82%] overflow-hidden lg:w-[78%]">
              <div className="aspect-[4/5]">
                <Img photo={photos.mesaPosta} cover sizes="(min-width:1024px) 40vw, 82vw" />
              </div>
            </Reveal>
            <Reveal variant="image" delay={200} className="absolute -bottom-10 left-0 w-[46%] overflow-hidden border-[6px] border-offwhite sm:border-8 lg:-left-6 lg:w-[44%]">
              <div className="aspect-[3/4]">
                <Img photo={photos.centroDeMesa} cover sizes="(min-width:1024px) 22vw, 46vw" />
              </div>
            </Reveal>
            <div className="absolute -top-6 left-[12%] hidden font-serif text-[9rem] font-light leading-none text-champagne/25 lg:block" aria-hidden>
              {site.yearsOfExperience}
            </div>
          </div>
        </Container>
      </section>

      {/* CATEGORIAS */}
      <section className="bg-linen py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Reveal><Eyebrow>O que criamos</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 max-w-xl font-serif text-[2.3rem] font-light leading-[1.06] text-petroleo sm:text-5xl">
                  Cada celebração, um <em className="text-champagne-dark">cenário</em> único.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200}><TextLink to="/servicos">Todos os serviços</TextLink></Reveal>
          </div>
        </Container>

        <div className="mt-12 sm:mt-16">
          <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 md:mx-auto md:grid md:max-w-site md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-4 lg:px-12">
            {highlights.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 90} className="w-[78vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none">
                <Link to={`/portfolio?categoria=${c.slug}`} className="group relative block overflow-hidden bg-petroleo">
                  <div className="aspect-[3/4] overflow-hidden">
                    <Img photo={c.photo} cover sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 78vw" className="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.06]" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-petroleo-deep/90 via-petroleo-deep/10 to-transparent transition-opacity duration-700 group-hover:opacity-90" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-offwhite lg:p-7">
                    <span className="text-[0.62rem] tracking-label text-champagne-light">0{i + 1}</span>
                    <h3 className="mt-2 font-serif text-[1.9rem] font-light leading-tight">{c.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-wide2 text-offwhite/80 transition-colors group-hover:text-champagne-light">
                      Ver trabalhos <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* PORTFÓLIO EM DESTAQUE */}
      <section className="bg-offwhite py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal><Eyebrow>Portfólio</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] text-petroleo sm:text-5xl lg:text-[3.6rem]">
                  Detalhes que <em className="text-champagne-dark">contam histórias</em>.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[0.95rem] leading-[1.85] text-grafite-soft">
                Uma seleção de composições, texturas e flores — o olhar atento que transforma o espaço em experiência.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-6">
            <Reveal variant="image" className="col-span-2 lg:col-span-7">
              <Figure photo={photos.corredor} ratio="aspect-[4/3]" caption="Cerimônias" sizes="(min-width:1024px) 58vw, 100vw" />
            </Reveal>
            <Reveal variant="image" delay={120} className="col-span-1 lg:col-span-5 lg:mt-28">
              <Figure photo={photos.buqueColorido} ratio="aspect-[3/4] lg:aspect-[4/5]" caption="Buquês" sizes="(min-width:1024px) 40vw, 50vw" />
            </Reveal>
            <Reveal variant="image" delay={60} className="col-span-1 lg:col-span-4">
              <Figure photo={photos.bolo} ratio="aspect-[3/4]" caption="Festas de 15 anos" sizes="(min-width:1024px) 33vw, 50vw" />
            </Reveal>
            <Reveal variant="image" delay={160} className="col-span-2 lg:col-span-8 lg:-mt-24 lg:self-end">
              <Figure photo={photos.mesasArranjos} ratio="aspect-[16/10]" caption="Casamentos" sizes="(min-width:1024px) 66vw, 100vw" />
            </Reveal>
          </div>

          <div className="mt-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <DemoNote>Fotografias ilustrativas nesta demonstração.</DemoNote>
            <ButtonLink to="/portfolio" variant="outline-dark" arrow className="w-full sm:w-auto">Ver portfólio completo</ButtonLink>
          </div>
        </Container>
      </section>

      {/* DIFERENCIAIS */}
      <section className="relative overflow-hidden bg-petroleo py-24 text-offwhite sm:py-32 lg:py-40">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-champagne/15" aria-hidden />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[34rem] w-[34rem] rounded-full border border-champagne/10" aria-hidden />
        <Container className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal><Eyebrow light>Nossos diferenciais</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] sm:text-5xl">
                A excelência está nos <em className="text-champagne-light">detalhes</em>.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-sm text-[0.95rem] leading-[1.85] text-offwhite/70">
                Mais do que montar um ambiente, cuidamos para que cada elemento contribua para a emoção do seu dia.
              </p>
            </Reveal>
          </div>
          <ol className="grid gap-px overflow-hidden bg-offwhite/10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {differentials.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 100} className="bg-petroleo p-8 sm:p-10">
                <span className="font-serif text-5xl font-light text-champagne">{i === 0 ? site.yearsOfExperience : `0${i + 1}`}</span>
                <h3 className="mt-6 font-serif text-[1.6rem] leading-tight">{d.title}</h3>
                <p className="mt-4 text-[0.9rem] leading-[1.8] text-offwhite/70">{d.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* CITAÇÃO EDITORIAL */}
      <section className="relative overflow-hidden bg-grafite text-offwhite">
        <div className="absolute inset-0">
          <Img photo={photos.aliancasPeonias} cover sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-grafite/55" aria-hidden />
        <Container className="relative flex min-h-[60svh] items-center justify-center py-24 text-center">
          <Reveal>
            <blockquote className="mx-auto max-w-3xl font-serif text-[2rem] font-light italic leading-[1.2] sm:text-5xl">
              “Cada celebração é única. A decoração também deve ser.”
            </blockquote>
            <p className="mt-8 text-[0.62rem] uppercase tracking-label text-champagne-light">{site.name}</p>
          </Reveal>
        </Container>
      </section>

      <CtaSection photo={photos.gazebo} />
    </>
  );
}

function Figure({ photo, ratio, caption, sizes }: { photo: Photo; ratio: string; caption: string; sizes: string }) {
  return (
    <figure className="group">
      <Link to="/portfolio" className="block overflow-hidden" aria-label={`Ver portfólio: ${caption}`}>
        <div className={`${ratio} overflow-hidden`}>
          <Img photo={photo} cover sizes={sizes} className="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.04]" />
        </div>
      </Link>
      <figcaption className="mt-3 flex items-center gap-3 text-[0.6rem] uppercase tracking-label text-grafite-soft">
        <span className="h-px w-6 bg-champagne" aria-hidden />
        {caption}
      </figcaption>
    </figure>
  );
}
