import { locationSuffix, site } from './site';

/**
 * SEO por página. Os títulos incorporam automaticamente a cidade
 * configurada em site.ts (SEO local).
 */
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
    title: `${site.name} | Decoração de Eventos e Casamentos${loc}`,
    description: `Há ${site.yearsOfExperience} anos criando decorações de casamentos, cerimônias, festas de 15 anos e eventos especiais${loc}. Ambientes sofisticados, personalizados e inesquecíveis.`,
  },
  sobre: {
    path: '/sobre',
    title: `Sobre nós | ${site.name} — ${site.yearsOfExperience} anos de decoração de eventos`,
    description: `Conheça a ${site.name}: ${site.yearsOfExperience} anos de trajetória em decoração de eventos, com atendimento personalizado e atenção a cada detalhe.`,
  },
  servicos: {
    path: '/servicos',
    title: `Serviços | Decoração de casamentos, cerimônias e 15 anos${loc} | ${site.name}`,
    description: `Decoração de casamentos, decoração de cerimônias, festas de 15 anos, buquês e arranjos florais e outros eventos especiais${loc}. Solicite seu orçamento.`,
  },
  portfolio: {
    path: '/portfolio',
    title: `Portfólio | Decoração de eventos${loc} | ${site.name}`,
    description: `Galeria de decorações de casamentos, cerimônias, festas de 15 anos, buquês e eventos especiais da ${site.name}.`,
  },
  depoimentos: {
    path: '/depoimentos',
    title: `Depoimentos | ${site.name}`,
    description: `Momentos especiais, histórias inesquecíveis: o que dizem os clientes da ${site.name} sobre a decoração dos seus eventos.`,
  },
  contato: {
    path: '/contato',
    title: `Contato e orçamento | ${site.name}`,
    description: `Solicite o orçamento da decoração do seu casamento, cerimônia, festa de 15 anos ou evento especial${loc}. Atendimento pelo WhatsApp.`,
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
