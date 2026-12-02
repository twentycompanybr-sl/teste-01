import { ButtonLink } from '../components/Button';
import { Container, Eyebrow } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';

export default function NotFound() {
  return (
    <>
      <Seo meta={pages.notFound} />
      <section className="flex min-h-[90svh] items-center bg-petroleo text-offwhite">
        <Container className="py-40 text-center">
          <Eyebrow light className="justify-center">Erro 404</Eyebrow>
          <h1 className="mx-auto mt-8 max-w-2xl font-serif text-5xl font-light leading-[1.05] sm:text-6xl">
            Esta página não faz parte do <em className="text-champagne-light">cenário</em>.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-[0.95rem] text-offwhite/70">O endereço pode ter mudado ou não existir mais.</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink to="/" variant="champagne">Voltar ao início</ButtonLink>
            <ButtonLink to="/portfolio" variant="outline-light">Ver portfólio</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
