import type { CategorySlug } from './categories';
import { photos, type Photo } from './images';

/**
 * SERVIÇOS
 * ------------------------------------------------------------
 * Para adicionar, remover ou reordenar serviços basta editar este array.
 * A página de Serviços é gerada automaticamente a partir dele.
 */
export interface Service {
  slug: CategorySlug;
  title: string;
  kicker: string;
  description: string;
  photo: Photo;
  /** Categoria da galeria relacionada (link "Ver fotos"). */
  portfolioCategory?: CategorySlug;
}

export const services: Service[] = [
  {
    slug: 'eventos',
    title: 'Buffet para eventos',
    kicker: 'Gastronomia para eventos',
    description:
      'Buffet sob medida para cada ocasião, com serviço de catering profissional. Do aniversário em casa ao grande evento, cuidamos da comida para que você aproveite cada momento com os seus convidados.',
    photo: photos.buffet,
    portfolioCategory: 'eventos',
  },
  {
    slug: 'pratos',
    title: 'Menu personalizado',
    kicker: 'Feito para você',
    description:
      'Cada evento tem um cardápio pensado de acordo com a ocasião, o número de convidados e o gosto de quem celebra. Conte o que você imagina e montamos juntos o menu ideal.',
    photo: photos.tabuaFrios,
    portfolioCategory: 'pratos',
  },
  {
    slug: 'salgados',
    title: 'Salgados',
    kicker: 'Sabor brasileiro',
    description:
      'Os salgados que fazem parte de toda boa festa brasileira, preparados para servir no seu evento ou para encomendar. Uma forma deliciosa de trazer o sabor de casa para a sua celebração.',
    photo: photos.pasteis,
    portfolioCategory: 'salgados',
  },
  {
    slug: 'doces',
    title: 'Bolos e sobremesas',
    kicker: 'Para adoçar a festa',
    description:
      'Bolos e sobremesas para completar o menu e deixar a mesa ainda mais bonita. Uma doce finalização para aniversários, casamentos e celebrações de todos os tamanhos.',
    photo: photos.boloFrutas,
    portfolioCategory: 'doces',
  },
  {
    slug: 'hampers',
    title: 'Hampers',
    kicker: 'Presentes com sabor',
    description:
      'Cestas de presente montadas com cuidado — uma forma especial de surpreender quem você gosta ou de presentear clientes e colaboradores em datas especiais.',
    photo: photos.tabuaRustica,
    portfolioCategory: 'hampers',
  },
];
