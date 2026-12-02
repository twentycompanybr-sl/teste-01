import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { categoryLabel } from '../data/categories';
import { src } from '../data/images';
import type { PortfolioItem } from '../data/portfolio';
import { ArrowLeft, ArrowRight, Close } from './Icons';

interface Props {
  items: PortfolioItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

/** Visualizador ampliado com navegação por setas, teclado e gesto de deslizar. */
export function Lightbox({ items, index, onClose, onChange }: Props) {
  const item = items[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const total = items.length;
  const go = (d: number) => onChange((index + d + total) % total);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      prev?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    // Pré-carrega as imagens vizinhas
    [1, -1].forEach((d) => {
      const n = items[(index + d + total) % total];
      if (n) new Image().src = src(n.photo, 1600);
    });
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!item) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de fotografias"
      className="fixed inset-0 z-[80] flex animate-fadeIn flex-col bg-[#0f2224] text-offwhite"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="text-[0.66rem] uppercase tracking-label text-offwhite/60" aria-live="polite">
          <span className="text-champagne">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar visualizador" className="-mr-2 flex h-12 w-12 items-center justify-center transition-colors hover:text-champagne">
          <Close className="h-7 w-7" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img
          key={item.photo.file}
          src={src(item.photo, 1600)}
          alt={item.photo.alt}
          className="max-h-full max-w-full animate-fadeIn object-contain shadow-2xl"
        />
        <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="lb-nav left-3 sm:left-6">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Próxima foto" className="lb-nav right-3 sm:right-6">
          <ArrowRight className="h-6 w-6" />
        </button>
      </div>

      <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-center sm:px-8">
        <p className="text-[0.66rem] uppercase tracking-label text-champagne">{categoryLabel(item.category)}</p>
        <p className="mx-auto mt-2 max-w-2xl font-serif text-lg italic text-offwhite/85">{item.title ?? item.photo.alt}</p>
        {item.photo.illustrative && <p className="mt-1 text-[0.65rem] tracking-wide text-offwhite/45">Imagem ilustrativa</p>}
      </div>
    </div>,
    document.body,
  );
}
