/**
 * Categorias — usadas no filtro da galeria, nos blocos da página
 * inicial e no formulário de orçamento.
 */
export const categories = [
  { slug: 'eventos', label: 'Buffets e eventos', eventLabel: 'Buffet para evento' },
  { slug: 'salgados', label: 'Salgados', eventLabel: 'Salgados' },
  { slug: 'pratos', label: 'Pratos e menus', eventLabel: 'Menu personalizado' },
  { slug: 'doces', label: 'Bolos e sobremesas', eventLabel: 'Bolos e sobremesas' },
  { slug: 'hampers', label: 'Hampers', eventLabel: 'Hampers' },
  { slug: 'drinks', label: 'Drinks', eventLabel: 'Drinks' },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export const categoryLabel = (slug: CategorySlug) => categories.find((c) => c.slug === slug)?.label ?? slug;

/** Tipos de ocasião oferecidos no formulário de orçamento. */
export const occasions = [
  'Aniversário',
  'Casamento',
  'Batizado ou chá',
  'Evento corporativo',
  'Festa particular',
  'Encomenda de salgados ou doces',
  'Hampers',
  'Outro',
] as const;
