import type { CategorySlug } from './categories';
import { photos, type Photo } from './images';

/**
 * SERVIÇOS
 * ------------------------------------------------------------
 * Para adicionar, remover ou reordenar serviços basta editar este array.
 * A página de Serviços é gerada automaticamente a partir dele.
 */
export interface Service {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  photo: Photo;
  /** Categoria do portfólio relacionada (link "Ver trabalhos"). */
  portfolioCategory?: CategorySlug;
}

export const services: Service[] = [
  {
    slug: 'casamentos',
    title: 'Decoração de casamentos',
    kicker: 'Recepção & cenografia',
    description:
      'Da mesa de convidados ao cenário principal, cada elemento é pensado para traduzir a história do casal. Paleta, flores, iluminação e composição trabalham juntas para criar uma atmosfera única, elegante e acolhedora.',
    photo: photos.mesaLonga,
    portfolioCategory: 'casamentos',
  },
  {
    slug: 'cerimonias',
    title: 'Decoração de cerimônias',
    kicker: 'O momento do sim',
    description:
      'Altar, corredor e ambientação pensados para emoldurar o momento mais simbólico do dia. Ao ar livre ou em ambientes internos, uma decoração delicada que valoriza o espaço e a emoção da cerimônia.',
    photo: photos.corredor,
    portfolioCategory: 'cerimonias',
  },
  {
    slug: 'xv-anos',
    title: 'Festas de 15 anos',
    kicker: 'Uma noite para ser lembrada',
    description:
      'Uma celebração com a personalidade da debutante. Criamos cenários sofisticados e cheios de significado, do conceito aos detalhes da mesa, para uma noite marcante na vida dela e da família.',
    photo: photos.palco,
    portfolioCategory: 'xv-anos',
  },
  {
    slug: 'buques',
    title: 'Buquês e arranjos florais',
    kicker: 'Flores com intenção',
    description:
      'Buquês e arranjos compostos com sensibilidade, em harmonia com a decoração e o estilo do evento. Peças que acompanham a noiva, a debutante e os ambientes com delicadeza e personalidade.',
    photo: photos.buquePessego,
    portfolioCategory: 'buques',
  },
  {
    slug: 'outros',
    title: 'Outros eventos especiais',
    kicker: 'Celebrações sob medida',
    description:
      'Aniversários, bodas, noivados e outras datas que merecem um cenário à altura. Cada proposta é desenvolvida de acordo com o estilo, o espaço e o desejo de quem celebra.',
    photo: photos.brinde,
    portfolioCategory: 'outros',
  },
];
