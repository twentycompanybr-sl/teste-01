import { links, photos, profile } from '../content/site'
import { Button } from './Button'
import { Photo } from './Photo'
import { WhatsApp } from './Icons'

export function Hero() {
  return (
    <section id="inicio" aria-label="Início" className="relative overflow-hidden bg-ivory lg:min-h-[100svh]">
      {/* fotografia */}
      <div className="relative h-[62svh] min-h-[400px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[49%]">
        <div className="absolute inset-0 animate-slow-zoom">
          <Photo img={photos.hero} priority sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" imgClassName="object-[center_20%]" />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ivory/70 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ivory via-ivory/70 to-transparent lg:hidden" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-ivory/50 to-transparent lg:block" />
        <p className="absolute bottom-10 right-5 hidden origin-bottom-right -rotate-90 translate-x-full text-[0.58rem] font-semibold uppercase tracking-[0.4em] text-cocoa/60 sm:block lg:bottom-14 lg:right-10 lg:text-ivory/80">
          {profile.cro}
        </p>
      </div>

      {/* texto */}
      <div className="wrap relative -mt-12 pb-16 sm:-mt-16 lg:mt-0 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-24 lg:pt-32">
        <div className="lg:w-[47%] lg:pr-6">
          <p className="eyebrow animate-[rise_1s_var(--ease-lux)_.2s_both]">Ipatinga · Minas Gerais</p>
          <h1 className="display mt-6 text-[2.75rem] leading-[0.98] text-cocoa sm:text-6xl lg:text-[4.6rem] xl:text-[5.4rem]">
            <span className="block animate-[rise_1.1s_var(--ease-lux)_.3s_both]">Realce sua beleza.</span>
            <span className="block animate-[rise_1.1s_var(--ease-lux)_.45s_both] italic text-gold">Revele sua essência.</span>
          </h1>
          <p className="mt-7 max-w-md animate-[rise_1.1s_var(--ease-lux)_.6s_both] text-[1rem] leading-relaxed text-taupe sm:text-lg">
            Uma abordagem personalizada da harmonização facial, que valoriza seus traços e respeita a sua individualidade.
          </p>

          <div className="mt-9 flex animate-[rise_1.1s_var(--ease-lux)_.75s_both] items-center gap-5">
            <span aria-hidden="true" className="h-px w-12 bg-gold" />
            <p className="leading-tight">
              <span className="block font-serif text-xl text-cocoa">{profile.name}</span>
              <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-taupe">
                {profile.profession} <span className="text-gold">|</span> {profile.specialty}
              </span>
            </p>
          </div>

          <div className="mt-10 flex animate-[rise_1.1s_var(--ease-lux)_.9s_both] flex-col gap-3 sm:flex-row">
            <Button href="#resultados" variant="outline">Conheça meu trabalho</Button>
            <Button href={links.whatsapp} icon={<WhatsApp />} arrow={false}>Agendar avaliação</Button>
          </div>
        </div>
      </div>

      {/* indicação de rolagem */}
      <a href="#resultados" aria-label="Rolar para a próxima seção" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:left-12 lg:flex lg:translate-x-0">
        <span className="text-[0.56rem] font-semibold uppercase tracking-[0.36em] text-taupe [writing-mode:vertical-rl]">Role</span>
        <span className="relative block h-14 w-px overflow-hidden bg-cocoa/10">
          <span className="absolute inset-0 animate-scroll-cue bg-gold" />
        </span>
      </a>
    </section>
  )
}
