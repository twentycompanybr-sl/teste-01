import { site } from '../config/site';

/**
 * Logotipo oficial "Decorarte" (lettering extraído da marca da empresa).
 * Arquivos: /public/logo-decorarte-light.png (fundos escuros) e
 *           /public/logo-decorarte-dark.png (fundos claros).
 * Proporção original: 1406 × 336.
 */
const sizes = {
  sm: 'h-8 sm:h-9',
  md: 'h-9 sm:h-10 lg:h-11',
  lg: 'h-14 sm:h-16',
  xl: 'h-[4.5rem] sm:h-24 lg:h-28',
};

export function Logo({ tone = 'light', size = 'md', className = '' }: { tone?: 'light' | 'dark'; size?: keyof typeof sizes; className?: string }) {
  return (
    <img
      src={`/logo-decorarte-${tone}.png`}
      alt={site.name}
      width={1406}
      height={336}
      decoding="async"
      className={`w-auto select-none ${sizes[size]} ${className}`}
    />
  );
}
