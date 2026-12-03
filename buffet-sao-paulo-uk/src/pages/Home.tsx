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
  { slug: 'eventos', title: 'Buffets e eventos', photo: photos.banquete },
  { slug: 'salgados', title: 'Salgados', photo: photos.pasteis },
  { slug: 'doces', title: 'Bolos e sobremesas', photo: photos.tacinhasMorango },
  { slug: 'hampers', title: 'Hampers', photo: photos.tabuaRustica },
];

const differentials = [
  {
    title: 'Buffet sob medida',
    text: 'Cada ocasião é única. O buffet é pensado para o seu evento, o seu espaço e os seus convidados.',
  },
  {
    title: 'Menu personalizado',
    text: 'Você escolhe junto com a gente o cardápio ideal, de acordo com o seu gosto e o estilo da festa.',
  },
  {
    title: 'Catering profissional',
    text: 'Um serviço completo e organizado, para que você aproveite o seu evento sem preocupações.',
  },
  {
    title: 'Sabor brasileiro',
    text: 'Salgados, pratos, bolos e sobremesas com o sabor de casa — servidos no Reino Unido.',
  },
];

export default function Home() {
  return (
    <>
      <Seo meta={pages.home} />

      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink-deep text-offwhite sm:items-center">
        <div className="absolute inset-0 animate-heroZoom">
          <Img photo={photos.buffet} cover priority sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/60 via-ink-deep/65 to-ink-deep/95 sm:bg-gradient-to-r sm:from-ink-deep/90 sm:via-ink-deep/55 sm:to-ink-deep/10" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-deep/70 to-transparent" aria-hidden />

        <Container className="relative pb-28 pt-36 sm:pb-24">
          <div className="max-w-3xl">
            <Reveal>
              <Logo size="xl" />
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow light className="mt-9">
                <span className="hidden sm:inline">Buffet e catering ·&nbsp;</span>Gastronomia para eventos
              </Eyebrow>
            </Reveal>
            <Reveal delay={200}>
              <h1 className="mt-6 font-serif text-[2.9rem] font-light leading-[1] sm:text-7xl lg:text-[5.4rem]">
                Buffet sob medida para <em className="font-normal text-accent-light">cada ocasião</em>.
              </h1>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-7 max-w-lg text-[0.98rem] leading-relaxed text-offwhite/85 sm:text-[1.05rem]">
                Serviço de catering profissional, menu personalizado e o sabor do Brasil para o seu evento no Reino Unido.
              </p>
            </Reveal>
            <Reveal delay={440} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <ButtonLink to="/contato" variant="accent" arrow>Solicite seu orçamento</ButtonLink>
              <ButtonLink to="/galeria" variant="outline-light">Veja nossos pratos</ButtonLink>
            </Reveal>
          </div>
        </Container>

        <div className="absolute bottom-8 right-6 hidden flex-col items-center gap-3 text-offwhite/70 sm:right-10 sm:flex" aria-hidden>
          <span className="text-[0.58rem] uppercase tracking-label [writing-mode:vertical-rl]">Role</span>
          <span className="relative h-16 w-px overflow-hidden bg-offwhite/20">
            <span className="absolute inset-0 animate-scrollLine bg-accent" />
          </span>
        </div>
      </section>

      {/* APRESENTAÇÃO */}
      <section className="overflow-hidden bg-offwhite py-24 sm:py-32 lg:py-40">
        <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal><Eyebrow>Sobre o {site.shortName}</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-serif text-[2.4rem] font-light leading-[1.05] text-ink sm:text-5xl lg:text-[3.6rem]">
                Boa comida reúne as <em className="text-accent-dark">pessoas</em>.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 text-[0.95rem] leading-[1.85] text-grafite-soft">
                O {site.name} leva para a sua celebração um buffet pensado para cada ocasião, com serviço de catering profissional e um menu
                personalizado. Do salgado ao prato principal, das sobremesas aos hampers, cuidamos de cada detalhe da mesa para que o seu
                evento seja lembrado pelo sabor.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-9">
              <TextLink to="/sobre">Conheça o buffet</TextLink>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <Reveal variant="image" className="relative ml-auto w-[82%] overflow-hidden lg:w-[78%]">
              <div className="aspect-[4/5]">
                <Img photo={photos.mesaAoArLivre} cover sizes="(min-width:1024px) 40vw, 82vw" />
              </div>
            </Reveal>
            <Reveal variant="image" delay={200} className="absolute -bottom-10 left-0 w-[46%] overflow-hidden border-[6px] border-offwhite sm:border-8 lg:-left-6 lg:w-[44%]">
              <div className="aspect-[3/4]">
                <Img photo={photos.miniTortas} cover sizes="(min-width:1024px) 22vw, 46vw" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* CATEGORIAS */}
      <section className="bg-linen py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Reveal><Eyebrow>O que servimos</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 max-w-xl font-serif text-[2.3rem] font-light leading-[1.06] text-ink sm:text-5xl">
                  Um menu para <em className="text-accent-dark">cada momento</em>.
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
                <Link to={`/galeria?categoria=${c.slug}`} className="group relative block overflow-hidden bg-ink">
                  <div className="aspect-[3/4] overflow-hidden">
                    <Img photo={c.photo} cover sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 78vw" className="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.06]" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/10 to-transparent transition-opacity duration-700 group-hover:opacity-90" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-offwhite lg:p-7">
                    <span className="text-[0.62rem] tracking-label text-accent-light">0{i + 1}</span>
                    <h3 className="mt-2 font-serif text-[1.9rem] font-light leading-tight">{c.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-wide2 text-offwhite/80 transition-colors group-hover:text-accent-light">
                      Ver fotos <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* GALERIA EM DESTAQUE */}
      <section className="bg-offwhite py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal><Eyebrow>Galeria</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] text-ink sm:text-5xl lg:text-[3.6rem]">
                  Sabor que se vê <em className="text-accent-dark">na mesa</em>.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={200} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[0.95rem] leading-[1.85] text-grafite-soft">
                Pratos, salgados, doces e drinks preparados e apresentados com cuidado — porque a comida também é parte da festa.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-6">
            <Reveal variant="image" className="col-span-2 lg:col-span-7">
              <Figure photo={photos.tabuaFrios} ratio="aspect-[4/3]" caption="Pratos e menus" sizes="(min-width:1024px) 58vw, 100vw" />
            </Reveal>
            <Reveal variant="image" delay={120} className="col-span-1 lg:col-span-5 lg:mt-28">
              <Figure photo={photos.espetinhos} ratio="aspect-[3/4] lg:aspect-[4/5]" caption="Grelhados" sizes="(min-width:1024px) 40vw, 50vw" />
            </Reveal>
            <Reveal variant="image" delay={60} className="col-span-1 lg:col-span-4">
              <Figure photo={photos.drinksFrutas} ratio="aspect-[3/4]" caption="Drinks" sizes="(min-width:1024px) 33vw, 50vw" />
            </Reveal>
            <Reveal variant="image" delay={160} className="col-span-2 lg:col-span-8 lg:-mt-24 lg:self-end">
              <Figure photo={photos.boloFrutas} ratio="aspect-[16/10]" caption="Bolos e sobremesas" sizes="(min-width:1024px) 66vw, 100vw" />
            </Reveal>
          </div>

          <div className="mt-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <DemoNote>Fotografias ilustrativas nesta demonstração.</DemoNote>
            <ButtonLink to="/galeria" variant="outline-dark" arrow className="w-full sm:w-auto">Ver galeria completa</ButtonLink>
          </div>
        </Container>
      </section>

      {/* DIFERENCIAIS */}
      <section className="relative overflow-hidden bg-ink py-24 text-offwhite sm:py-32 lg:py-40">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-accent/20" aria-hidden />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[34rem] w-[34rem] rounded-full border border-accent/10" aria-hidden />
        <Container className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal><Eyebrow light>Por que nos escolher</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] sm:text-5xl">
                Cuidado do cardápio <em className="text-accent-light">ao serviço</em>.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-sm text-[0.95rem] leading-[1.85] text-offwhite/70">
                Mais do que servir comida, cuidamos para que cada convidado tenha uma experiência à mesa.
              </p>
            </Reveal>
          </div>
          <ol className="grid gap-px overflow-hidden bg-offwhite/10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {differentials.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 100} className="bg-ink p-8 sm:p-10">
                <span className="font-serif text-5xl font-light text-accent-light">0{i + 1}</span>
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
          <Img photo={photos.brinde} cover sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-ink-deep/60" aria-hidden />
        <Container className="relative flex min-h-[60svh] items-center justify-center py-24 text-center">
          <Reveal>
            <blockquote className="mx-auto max-w-3xl font-serif text-[2rem] font-light italic leading-[1.2] sm:text-5xl">
              “Toda celebração fica melhor em volta de uma boa mesa.”
            </blockquote>
            <p className="mt-8 text-[0.62rem] uppercase tracking-label text-accent-light">{site.name}</p>
          </Reveal>
        </Container>
      </section>

      <CtaSection photo={photos.mesaCompartilhada} button="Vamos conversar?" />
    </>
  );
}

function Figure({ photo, ratio, caption, sizes }: { photo: Photo; ratio: string; caption: string; sizes: string }) {
  return (
    <figure className="group">
      <Link to="/galeria" className="block overflow-hidden" aria-label={`Ver galeria: ${caption}`}>
        <div className={`${ratio} overflow-hidden`}>
          <Img photo={photo} cover sizes={sizes} className="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.04]" />
        </div>
      </Link>
      <figcaption className="mt-3 flex items-center gap-3 text-[0.6rem] uppercase tracking-label text-grafite-soft">
        <span className="h-px w-6 bg-accent" aria-hidden />
        {caption}
      </figcaption>
    </figure>
  );
}
