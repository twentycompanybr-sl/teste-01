import { links, photos } from '../content/site'
import { Button } from './Button'
import { WhatsApp } from './Icons'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-titulo" className="relative isolate overflow-hidden bg-cocoa-deep py-32 text-ivory sm:py-44 lg:py-52">
      <Photo img={photos.finalCta} tone="dark" sizes="100vw" className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[68%]" imgClassName="object-[55%_30%] opacity-90" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(42,30,24,.92)_0%,rgba(42,30,24,.72)_45%,rgba(42,30,24,.35)_100%)] lg:bg-[linear-gradient(90deg,#2a1e18_0%,#2a1e18_33%,rgba(42,30,24,.6)_52%,rgba(42,30,24,.2)_100%)]" />
      <div className="wrap">
        <div className="max-w-2xl">
          <Reveal><p className="eyebrow">Agende sua avaliação</p></Reveal>
          <Reveal delay={80}>
            <h2 id="cta-titulo" className="display mt-7 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
              Sua beleza merece
              <span className="block italic text-gold-soft">um olhar especial.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-champagne/85">
              Conheça uma abordagem personalizada para valorizar seus traços e respeitar sua essência.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-11">
            <Button href={links.whatsapp} variant="light" icon={<WhatsApp />} arrow={false} className="w-full sm:w-auto">
              Agendar minha avaliação
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
