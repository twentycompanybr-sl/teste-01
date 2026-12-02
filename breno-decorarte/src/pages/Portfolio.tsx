import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ButtonAnchor } from '../components/Button';
import { Instagram, Plus } from '../components/Icons';
import { Img } from '../components/Img';
import { Lightbox } from '../components/Lightbox';
import { Container, CtaSection, DemoNote, Eyebrow, PageHero } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';
import { instagramUrl, site } from '../config/site';
import { categories, categoryLabel, type CategorySlug } from '../data/categories';
import { photos } from '../data/images';
import { portfolio } from '../data/portfolio';

type Filter = 'todos' | CategorySlug;
const isCategory = (v: string | null): v is CategorySlug => categories.some((c) => c.slug === v);

export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState<Filter>('todos');
  const [open, setOpen] = useState<number | null>(null);

  // Lê o filtro da URL após a hidratação (mantém o HTML pré-renderizado consistente)
  useEffect(() => {
    const c = params.get('categoria');
    setFilter(isCategory(c) ? c : 'todos');
  }, [params]);

  const items = useMemo(() => (filter === 'todos' ? portfolio : portfolio.filter((p) => p.category === filter)), [filter]);

  const choose = (f: Filter) => {
    setFilter(f);
    setParams(f === 'todos' ? {} : { categoria: f }, { replace: true, preventScrollReset: true });
  };

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    portfolio.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return m;
  }, []);

  return (
    <>
      <Seo meta={pages.portfolio} />
      <PageHero
        compact
        photo={photos.corredor}
        eyebrow="Portfólio"
        title={<>Cenários que <em className="text-champagne-light">contam histórias</em>.</>}
        intro="Uma galeria de celebrações, composições e detalhes. Filtre por categoria e toque em uma fotografia para ampliá-la."
      />

      <section className="bg-offwhite pb-24 sm:pb-32">
        {/* Filtros */}
        <div className="sticky top-[68px] z-30 border-b border-petroleo/10 bg-offwhite/95 backdrop-blur-md">
          <Container className="!px-0 sm:!px-8 lg:!px-12">
            <div role="toolbar" aria-label="Filtrar por categoria" className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-4 sm:justify-center sm:px-0">
              {(['todos', ...categories.map((c) => c.slug)] as Filter[]).map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => choose(f)}
                    className={`shrink-0 border px-5 py-3 text-[0.64rem] font-medium uppercase tracking-wide2 transition-all duration-500 ease-lux ${
                      active ? 'border-petroleo bg-petroleo text-offwhite' : 'border-petroleo/15 text-grafite-soft hover:border-petroleo/50 hover:text-petroleo'
                    }`}
                  >
                    {f === 'todos' ? 'Todos' : categoryLabel(f)}
                    <sup className={`ml-1.5 text-[0.55rem] ${active ? 'text-champagne-light' : 'text-champagne-dark'}`}>
                      {f === 'todos' ? portfolio.length : counts.get(f) ?? 0}
                    </sup>
                  </button>
                );
              })}
            </div>
          </Container>
        </div>

        <Container className="pt-10 sm:pt-14">
          <DemoNote className="mb-8">
            As fotografias desta demonstração são ilustrativas e serão substituídas pelos trabalhos reais da {site.name}.
          </DemoNote>

          <p className="sr-only" aria-live="polite">{items.length} fotografias exibidas</p>

          <ul key={filter} className="columns-2 gap-3 sm:gap-4 lg:columns-3 lg:gap-6">
            {items.map((item, i) => (
              <li key={item.photo.file} className="mb-3 break-inside-avoid sm:mb-4 lg:mb-6" style={{ animation: `pageIn .8s cubic-bezier(.22,.61,.36,1) ${Math.min(i, 12) * 60}ms both` }}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden bg-linen text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                  aria-label={`Ampliar: ${item.title ?? item.photo.alt}`}
                >
                  <Img
                    photo={item.photo}
                    sizes="(min-width:1024px) 31vw, 48vw"
                    className="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.05]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-petroleo-deep/80 via-petroleo-deep/0 to-transparent opacity-0 transition-opacity duration-700 ease-lux group-hover:opacity-100" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between p-4 text-offwhite opacity-0 transition-all duration-700 ease-lux group-hover:translate-y-0 group-hover:opacity-100 sm:p-5" aria-hidden>
                    <span>
                      <span className="block text-[0.58rem] uppercase tracking-label text-champagne-light">{categoryLabel(item.category)}</span>
                      {item.title && <span className="mt-1 block font-serif text-lg italic">{item.title}</span>}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-offwhite/50">
                      <Plus className="h-4 w-4" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {instagramUrl && (
            <div className="mt-16 flex flex-col items-center gap-6 border-t border-petroleo/10 pt-16 text-center">
              <Eyebrow className="justify-center">Acompanhe</Eyebrow>
              <p className="font-serif text-3xl font-light text-petroleo sm:text-4xl">Veja mais trabalhos no Instagram</p>
              <ButtonAnchor href={instagramUrl} variant="outline-dark">
                <Instagram className="h-4 w-4" /> @{site.instagram}
              </ButtonAnchor>
            </div>
          )}
        </Container>
      </section>

      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}

      <CtaSection photo={photos.mesaLonga} title="Imagine a sua celebração aqui." text="Cada projeto é criado sob medida. Conte sua ideia e vamos dar forma a ela juntos." />
    </>
  );
}
