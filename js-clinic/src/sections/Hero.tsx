import { Link } from 'react-router-dom'
import Picture from '../components/Picture'
import { LogoMark } from '../components/Logo'
import { Sparkle } from '../components/Icons'

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-espresso text-ivory">
      {/* Fundo mobile: retrato em tela cheia */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[66svh] lg:hidden">
        <Picture name="dra-josiane-clinica" alt="" eager sizes="100vw" className="anim-zoom h-full w-full object-cover object-[50%_25%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/50 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-espresso via-espresso/70 to-transparent" />
      </div>

      {/* Monograma decorativo */}
      <LogoMark className="pointer-events-none absolute -right-24 top-1/2 -z-10 hidden h-[115%] -translate-y-1/2 text-gold/[0.035] lg:block" />

      <div className="container-lux grid items-end pt-[54svh] pb-28 lg:pt-32 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="anim-rise eyebrow" style={{ animationDelay: '.2s' }}>JS Clinic · Dra. Josiane Sales</p>
          <h1 className="display anim-rise mt-7 text-[2.6rem] uppercase leading-[0.98] tracking-[0.01em] sm:text-6xl xl:text-[5.1rem]" style={{ animationDelay: '.35s' }}>
            Beleza, <br />equilíbrio e <br />
            <em className="font-light text-gold normal-case italic">naturalidade.</em>
          </h1>
          <div className="anim-line mt-8 h-px w-24 bg-gold/70" style={{ animationDelay: '.8s' }} />
          <p className="anim-rise mt-8 max-w-md text-[1.02rem] leading-relaxed text-sand/85" style={{ animationDelay: '.6s' }}>
            Uma experiência personalizada em estética facial e odontológica, onde cada detalhe é pensado para valorizar sua beleza e respeitar sua individualidade.
          </p>
          <div className="anim-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '.8s' }}>
            <Link to="/#agendar" className="btn-gold">Agende sua avaliação</Link>
            <Link to="/#procedimentos" className="btn-line-light">Conheça nossos procedimentos</Link>
          </div>
        </div>

        {/* Retrato desktop em moldura arqueada */}
        <div className="relative hidden lg:col-span-5 lg:col-start-8 lg:block">
          <div className="anim-fade relative mx-auto aspect-[3/4.4] max-h-[78vh] w-full" style={{ animationDelay: '.3s' }}>
            <div className="absolute -inset-4 rounded-t-[999px] rounded-b-[28px] border border-gold/35" />
            <div className="relative h-full overflow-hidden rounded-t-[999px] rounded-b-[24px]">
              <Picture name="dra-josiane-clinica" alt="Dra. Josiane Sales na JS Clinic" eager sizes="40vw" className="anim-zoom h-full w-full object-cover object-[50%_20%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-7 -left-10 flex items-center gap-3 rounded-full border border-gold/30 bg-espresso/90 px-6 py-4 backdrop-blur">
              <Sparkle className="size-3 text-gold" />
              <span className="text-[0.65rem] tracking-[0.28em] text-sand uppercase">Belo Horizonte · MG</span>
            </div>
          </div>
        </div>
      </div>

      <Link to="/#resultados" aria-label="Rolar para a próxima seção" className="anim-fade absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.6rem] tracking-[0.35em] text-sand/60 uppercase" style={{ animationDelay: '1.4s' }}>
        <span className="relative h-10 w-6 rounded-full border border-sand/30">
          <span className="anim-scrolldot absolute top-2 left-1/2 -ml-[2px] h-[6px] w-[4px] rounded-full bg-gold" />
        </span>
      </Link>
    </section>
  )
}
