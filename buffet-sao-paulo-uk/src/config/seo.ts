import { locationSuffix, site } from './site';

/** SEO por página. Os títulos incorporam a localização configurada em site.ts (SEO local). */
export interface PageMeta {
  path: string;
  title: string;
  description: string;
  image?: string;
}

const loc = locationSuffix;

export const pages = {
  home: {
    path: '/',
    title: `${site.name} | Buffet e catering para eventos${loc}`,
    description: `Buffet sob medida para cada ocasião, com serviço de catering profissional${loc}. Menu personalizado, salgados, bolos, sobremesas e hampers.`,
  },
  sobre: {
    path: '/sobre',
    title: `Sobre nós | ${site.name}`,
    description: `Conheça o ${site.name}: gastronomia para eventos, menu personalizado e serviço de catering profissional${loc}.`,
  },
  servicos: {
    path: '/servicos',
    title: `Serviços | Buffet para eventos, salgados, bolos e hampers${loc} | ${site.name}`,
    description: `Buffet para eventos, menu personalizado, salgados, bolos e sobremesas e hampers${loc}. Solicite seu orçamento pelo WhatsApp.`,
  },
  portfolio: {
    path: '/galeria',
    title: `Galeria | ${site.name}`,
    description: `Fotos de buffets, salgados, pratos, bolos, sobremesas, hampers e drinks do ${site.name}.`,
  },
  depoimentos: {
    path: '/depoimentos',
    title: `Depoimentos | ${site.name}`,
    description: `O que dizem os clientes do ${site.name} sobre o buffet dos seus eventos.`,
  },
  contato: {
    path: '/contato',
    title: `Contato e orçamento | ${site.name}`,
    description: `Solicite o orçamento do buffet do seu evento${loc}. Atendimento pelo WhatsApp.`,
  },
  notFound: {
    path: '/404',
    title: `Página não encontrada | ${site.name}`,
    description: `A página que você procura não foi encontrada.`,
  },
} satisfies Record<string, PageMeta>;

export const prerenderRoutes: PageMeta[] = [
  pages.home,
  pages.sobre,
  pages.servicos,
  pages.portfolio,
  pages.depoimentos,
  pages.contato,
  pages.notFound,
];
