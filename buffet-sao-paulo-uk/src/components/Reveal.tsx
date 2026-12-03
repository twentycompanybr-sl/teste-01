import { createElement, useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

let observer: IntersectionObserver | null = null;
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            observer?.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
  }
  return observer;
}

interface Props {
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  /** Atraso em ms, para composições em sequência. */
  delay?: number;
  variant?: 'up' | 'fade' | 'image';
  style?: CSSProperties;
  [key: string]: unknown;
}

/** Animação de entrada suave ao rolar a página. Sem JavaScript, o conteúdo aparece normalmente. */
export function Reveal({ as = 'div', children, className = '', delay = 0, variant = 'up', style, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    const obs = getObserver();
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);
  return createElement(
    as,
    {
      ref,
      className: `reveal reveal-${variant} ${className}`,
      style: delay ? { ...style, transitionDelay: `${delay}ms` } : style,
      ...rest,
    },
    children,
  );
}
