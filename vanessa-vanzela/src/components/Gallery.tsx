import { useCallback, useState } from 'react'
import { gallery, links } from '../content/site'
import { ChevronLeft, ChevronRight, Instagram } from './Icons'
import { Modal } from './Modal'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), [])
  const onKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }, [go])
  const current = open !== null ? gallery[open] : null

  return (
    <section aria-labelledby="galeria-titulo" className="bg-sand py-24 sm:py-32 lg:py-40">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div id="galeria-titulo">
            <SectionHeading eyebrow="Galeria" title={['Um olhar sobre', 'nosso universo.']} />
          </div>
          <Reveal delay={150}>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-cocoa">
              <Instagram className="h-5 w-5 text-gold" />
              <span className="border-b border-cocoa/30 pb-1 transition-colors group-hover:border-cocoa">{links.instagramHandle}</span>
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 columns-2 gap-3 sm:gap-5 lg:mt-20 lg:columns-3 lg:gap-6">
          {gallery.map((img, i) => (
            <Reveal as="li" variant="image" key={i} delay={(i % 3) * 120} className="mb-3 break-inside-avoid sm:mb-5 lg:mb-6">
              <button onClick={() => setOpen(i)} aria-label={`Ampliar: ${img.alt}`} className="group relative block w-full overflow-hidden">
                <div style={{ aspectRatio: img.ratio ?? 3 / 4 }} className="w-full">
                  <Photo img={img} sizes="(min-width:1024px) 33vw, 50vw" className="h-full w-full transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-[1.05]" />
                </div>
                <span aria-hidden="true" className="absolute inset-0 bg-cocoa-deep/0 transition-colors duration-700 group-hover:bg-cocoa-deep/10" />
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <Modal open={!!current} onClose={close} label="Galeria" variant="stage" onKey={onKey}>
        {current && (
          <figure className="mx-auto flex max-w-5xl flex-col items-center">
            <div className="w-full" style={{ aspectRatio: current.ratio ?? 3 / 4, maxHeight: 'calc(100svh - 170px)', maxWidth: `calc((100svh - 170px) * ${current.ratio ?? 0.75})` }}>
              <Photo key={open} img={current} sizes="90vw" className="h-full w-full" imgClassName="!object-contain bg-cocoa-deep" tone="dark" />
            </div>
            <figcaption className="mt-5 flex w-full max-w-md items-center justify-between gap-4 text-ivory">
              <button onClick={() => go(-1)} aria-label="Foto anterior" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 hover:bg-ivory/10"><ChevronLeft className="h-5 w-5" /></button>
              <span className="text-center text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-champagne/80">{current.alt} · {(open ?? 0) + 1}/{gallery.length}</span>
              <button onClick={() => go(1)} aria-label="Próxima foto" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 hover:bg-ivory/10"><ChevronRight className="h-5 w-5" /></button>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  )
}
