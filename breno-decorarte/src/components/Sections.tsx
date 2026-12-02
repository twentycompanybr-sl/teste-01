import type { ReactNode } from 'react';
import { site } from '../config/site';
import type { Photo } from '../data/images';
import { ButtonLink } from './Button';
import { Img } from './Img';
import { Reveal } from './Reveal';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`flex items-center gap-4 text-[0.66rem] font-medium uppercase tracking-label ${light ? 'text-champagne-light' : 'text-champagne-dark'} ${className}`}>
      <span className="h-px w-10 bg-current" aria-hidden />
      {children}
    </p>
  );
}

/** Cabeçalho de página interna com fotografia em tela cheia. */
export function PageHero({
  photo,
  eyebrow,
  title,
  intro,
  compact = false,
}: {
  photo: Photo;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-petroleo-deep text-offwhite ${compact ? 'min-h-[64svh]' : 'min-h-[82svh]'}`}>
      <div className="absolute inset-0 animate-heroZoom">
        <Img photo={photo} cover priority sizes="100vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-petroleo-deep via-petroleo-deep/55 to-grafite/30" aria-hidden />
      <Container className="relative pb-14 pt-36 sm:pb-20 lg:pb-24">
        <Reveal>
          <Eyebrow light>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-6 max-w-4xl font-serif text-[2.75rem] font-light leading-[1.02] sm:text-6xl lg:text-[5.2rem]">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-offwhite/80 sm:text-base">{intro}</p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}

/** Chamada comercial reutilizável. */
export function CtaSection({
  title = 'Seu momento especial merece uma decoração inesquecível.',
  text = 'Conte para nós sobre a sua celebração. Vamos juntos criar um cenário à altura da sua história.',
  button = 'Vamos conversar?',
  photo,
}: {
  title?: string;
  text?: string;
  button?: string;
  photo: Photo;
}) {
  return (
    <section className="relative overflow-hidden bg-petroleo text-offwhite">
      <div className="absolute inset-0">
        <Img photo={photo} cover sizes="100vw" className="opacity-30" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-petroleo/80 via-petroleo/85 to-petroleo-deep" aria-hidden />
      <Container className="relative py-28 text-center sm:py-36">
        <Reveal>
          <Eyebrow light className="justify-center">{site.name}</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mx-auto mt-8 max-w-3xl font-serif text-[2.4rem] font-light leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-lg text-[0.95rem] leading-relaxed text-offwhite/75">{text}</p>
        </Reveal>
        <Reveal delay={300} className="mt-10">
          <ButtonLink to="/contato" variant="champagne" arrow className="w-full sm:w-auto">
            {button}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

/** Aviso discreto exibido apenas no modo demonstração. */
export function DemoNote({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  if (!site.demo) return null;
  return (
    <p className={`text-[0.68rem] tracking-wide ${light ? 'text-offwhite/55' : 'text-grafite-soft'} ${className}`}>
      <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-champagne align-middle" aria-hidden />
      {children}
    </p>
  );
}
