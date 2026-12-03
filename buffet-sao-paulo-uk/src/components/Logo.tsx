import { site } from '../config/site';

/**
 * Logotipo oficial Buffet São Paulo (extraído da marca da empresa).
 * Arquivos: /public/logo-buffet-sao-paulo-light.png (fundos escuros) e
 *           /public/logo-buffet-sao-paulo-dark.png (fundos claros).
 * Proporção: 1428 × 992.
 */
const sizes = {
  sm: 'h-10',
  md: 'h-11 sm:h-12 lg:h-14',
  lg: 'h-20 sm:h-24',
  xl: 'h-28 sm:h-36 lg:h-40',
};

export function Logo({ tone = 'light', size = 'md', className = '' }: { tone?: 'light' | 'dark'; size?: keyof typeof sizes; className?: string }) {
  return (
    <img
      src={`/logo-buffet-sao-paulo-${tone}.png`}
      alt={site.name}
      width={1428}
      height={992}
      decoding="async"
      className={`w-auto select-none ${sizes[size]} ${className}`}
    />
  );
}
