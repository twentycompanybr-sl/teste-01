import type { CategorySlug } from './categories';
import { photos, type Photo } from './images';

/**
 * GALERIA
 * ------------------------------------------------------------
 * A ordem do array é a ordem da galeria. Para adicionar uma foto,
 * cadastre-a em images.ts e inclua uma linha aqui.
 */
export interface PortfolioItem {
  photo: Photo;
  category: CategorySlug;
  title?: string;
}

export const portfolio: PortfolioItem[] = [
  { photo: photos.buffet, category: 'eventos' },
  { photo: photos.espetinhos, category: 'pratos' },
  { photo: photos.pasteis, category: 'salgados' },
  { photo: photos.tacinhasMorango, category: 'doces' },
  { photo: photos.tabuaFrios, category: 'pratos' },
  { photo: photos.drinksFrutas, category: 'drinks' },
  { photo: photos.caixaPresente, category: 'hampers' },
  { photo: photos.banquete, category: 'eventos' },
  { photo: photos.miniTortas, category: 'salgados' },
  { photo: photos.boloFrutas, category: 'doces' },
  { photo: photos.carneFatiada, category: 'pratos' },
  { photo: photos.coquetel, category: 'drinks' },
  { photo: photos.tabuaRustica, category: 'hampers' },
  { photo: photos.mesaAoArLivre, category: 'eventos' },
  { photo: photos.bruschettas, category: 'salgados' },
  { photo: photos.tiramisu, category: 'doces' },
  { photo: photos.costela, category: 'pratos' },
  { photo: photos.miniHamburgueres, category: 'salgados' },
  { photo: photos.cupcakes, category: 'doces' },
  { photo: photos.brinde, category: 'eventos' },
  { photo: photos.presentes, category: 'hampers' },
  { photo: photos.frangoFrito, category: 'salgados' },
  { photo: photos.pizza, category: 'pratos' },
  { photo: photos.nakedCake, category: 'doces' },
  { photo: photos.drinkServido, category: 'drinks' },
  { photo: photos.mesaCompartilhada, category: 'eventos' },
  { photo: photos.almondegas, category: 'salgados' },
  { photo: photos.tortinhasFrutas, category: 'doces' },
  { photo: photos.cestaPaes, category: 'hampers' },
  { photo: photos.chef, category: 'eventos' },
  { photo: photos.boloChocolate, category: 'doces' },
  { photo: photos.tortaLimao, category: 'doces' },
];
