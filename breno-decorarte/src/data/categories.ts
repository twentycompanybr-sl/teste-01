/**
 * Categorias de eventos — usadas no filtro do portfólio,
 * nos blocos da página inicial e no formulário de orçamento.
 */
export const categories = [
  { slug: 'casamentos', label: 'Casamentos', eventLabel: 'Casamento' },
  { slug: 'cerimonias', label: 'Cerimônias', eventLabel: 'Cerimônia' },
  { slug: 'xv-anos', label: 'XV anos', eventLabel: 'Festa de 15 anos' },
  { slug: 'buques', label: 'Buquês', eventLabel: 'Buquê / arranjos florais' },
  { slug: 'outros', label: 'Outros eventos', eventLabel: 'Outro evento especial' },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export const categoryLabel = (slug: CategorySlug) => categories.find((c) => c.slug === slug)?.label ?? slug;
