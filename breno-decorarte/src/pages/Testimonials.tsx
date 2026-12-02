import { ButtonAnchor, ButtonLink } from '../components/Button';
import { Instagram, Star } from '../components/Icons';
import { Img } from '../components/Img';
import { Reveal } from '../components/Reveal';
import { Container, DemoNote, Eyebrow, PageHero } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';
import { instagramUrl, site } from '../config/site';
import { photos } from '../data/images';
import { testimonials, type Testimonial } from '../data/testimonials';

function TestimonialCard({ t, sample = false }: { t: Testimonial; sample?: boolean }) {
  return (
    <figure className={`relative flex h-full flex-col bg-white ${sample ? 'outline-dashed outline-1 outline-offset-[-10px] outline-champagne/60' : ''}`}>
      {t.photo && (
        <div className="aspect-[16/10] overflow-hidden">
          <Img photo={t.photo} cover sizes="(min-width:1024px) 33vw, 100vw" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-8 sm:p-10">
        <span className="font-serif text-[4.5rem] leading-[0.6] text-champagne" aria-hidden>“</span>
        {t.rating && (
          <p className="mt-4 flex gap-1 text-champagne" aria-label={`Avaliação: ${t.rating} de 5`}>
            {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4" />)}
          </p>
        )}
        <blockquote className={`mt-5 flex-1 font-serif text-[1.35rem] font-light italic leading-[1.45] ${sample ? 'text-grafite-soft' : 'text-petroleo'}`}>
          {t.text}
        </blockquote>
        <figcaption className="mt-8 border-t border-petroleo/10 pt-6">
          <span className="block text-[0.72rem] font-medium uppercase tracking-wide2 text-grafite">{t.name}</span>
          {(t.event || t.source) && (
            <span className="mt-1.5 block text-[0.7rem] tracking-wide text-grafite-soft">
              {[t.event, t.source && `via ${t.source}`].filter(Boolean).join(' · ')}
            </span>
          )}
        </figcaption>
      </div>
      {sample && (
        <span className="absolute right-5 top-5 bg-champagne px-3 py-1.5 text-[0.55rem] font-medium uppercase tracking-wide2 text-grafite">
          Modelo de card
        </span>
      )}
    </figure>
  );
}

export default function Testimonials() {
  const has = testimonials.length > 0;
  return (
    <>
      <Seo meta={pages.depoimentos} />
      <PageHero
        compact
        photo={photos.buqueNoiva}
        eyebrow="Depoimentos"
        title={<>Momentos especiais, <em className="text-champagne-light">histórias inesquecíveis</em>.</>}
        intro="As palavras de quem confiou à Breno Decorarte a decoração de um dos dias mais importantes da sua vida."
      />

      <section className="bg-linen py-24 sm:py-32">
        <Container>
          {has ? (
            <ul className="columns-1 gap-6 md:columns-2 lg:columns-3">
              {testimonials.map((t, i) => (
                <Reveal as="li" key={`${t.name}-${i}`} delay={(i % 3) * 100} className="mb-6 break-inside-avoid">
                  <TestimonialCard t={t} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <Reveal><Eyebrow>Em breve</Eyebrow></Reveal>
                <Reveal delay={100}>
                  <h2 className="mt-6 font-serif text-[2.2rem] font-light leading-[1.08] text-petroleo sm:text-5xl">
                    As histórias de quem viveu a <em className="text-champagne-dark">experiência</em> {site.name}.
                  </h2>
                </Reveal>
                <Reveal delay={200}>
                  <p className="mt-6 max-w-lg text-[0.97rem] leading-[1.9] text-grafite-soft">
                    Estamos reunindo os relatos dos nossos clientes para compartilhá-los aqui — sempre com a autorização de cada um deles.
                  </p>
                </Reveal>
                {instagramUrl && (
                  <Reveal delay={300} className="mt-9">
                    <ButtonAnchor href={instagramUrl} variant="outline-dark"><Instagram className="h-4 w-4" /> Acompanhe no Instagram</ButtonAnchor>
                  </Reveal>
                )}
              </div>
              {site.demo && (
                <Reveal delay={200} className="lg:col-span-5 lg:col-start-8">
                  <TestimonialCard
                    sample
                    t={{
                      name: 'Nome do cliente',
                      event: 'Tipo de evento',
                      text: 'Aqui será exibido o depoimento real de um cliente, com nome, tipo de evento e, quando disponível, uma fotografia da celebração.',
                    }}
                  />
                  <DemoNote className="mt-5">Exemplo de layout — nenhum depoimento foi inventado.</DemoNote>
                </Reveal>
              )}
            </div>
          )}
        </Container>
      </section>

      {/* CONVITE */}
      <section className="bg-offwhite">
        <div className="grid lg:grid-cols-2">
          <Reveal variant="image" className="relative min-h-[60svh] overflow-hidden lg:min-h-[44rem]">
            <div className="absolute inset-0"><Img photo={photos.cadeirasNoivos} cover sizes="(min-width:1024px) 50vw, 100vw" /></div>
          </Reveal>
          <div className="flex items-center px-5 py-24 sm:px-12 lg:px-20 lg:py-32">
            <div className="max-w-lg">
              <Reveal><Eyebrow>Sua vez</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-6 font-serif text-[2.3rem] font-light leading-[1.06] text-petroleo sm:text-5xl">
                  Viva essa <em className="text-champagne-dark">experiência</em>.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-[0.97rem] leading-[1.9] text-grafite-soft">
                  A próxima história inesquecível pode ser a sua. Conte para nós como você imagina a sua celebração e vamos criar juntos um cenário
                  feito para emocionar.
                </p>
              </Reveal>
              <Reveal delay={300} className="mt-10">
                <ButtonLink to="/contato" variant="petroleo" arrow className="w-full sm:w-auto">Solicitar orçamento</ButtonLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
