import type { CategorySlug } from './categories';
import { photos, type Photo } from './images';

/**
 * PORTFÓLIO
 * ------------------------------------------------------------
 * A ordem do array é a ordem da galeria. Para adicionar um trabalho,
 * cadastre a foto em images.ts e inclua uma linha aqui.
 * `title` é opcional (ex.: nome do evento ou local, se autorizado pelo cliente).
 */
export interface PortfolioItem {
  photo: Photo;
  category: CategorySlug;
  title?: string;
}

export const portfolio: PortfolioItem[] = [
  { photo: photos.heroSalao, category: 'casamentos' },
  { photo: photos.gazebo, category: 'cerimonias' },
  { photo: photos.buqueColorido, category: 'buques' },
  { photo: photos.centroDeMesa, category: 'casamentos' },
  { photo: photos.palco, category: 'xv-anos' },
  { photo: photos.corredor, category: 'cerimonias' },
  { photo: photos.buquePessego, category: 'buques' },
  { photo: photos.mesaLonga, category: 'casamentos' },
  { photo: photos.brinde, category: 'outros' },
  { photo: photos.bolo, category: 'xv-anos' },
  { photo: photos.cadeirasNoivos, category: 'cerimonias' },
  { photo: photos.mesaPosta, category: 'casamentos' },
  { photo: photos.buqueRomantico, category: 'buques' },
  { photo: photos.mesaPraia, category: 'outros' },
  { photo: photos.baloes, category: 'xv-anos' },
  { photo: photos.aliancasPeonias, category: 'casamentos' },
  { photo: photos.maosBuque, category: 'cerimonias' },
  { photo: photos.buqueNoiva, category: 'buques' },
  { photo: photos.doces, category: 'xv-anos' },
  { photo: photos.luzes, category: 'outros' },
  { photo: photos.mesasArranjos, category: 'casamentos' },
  { photo: photos.placa, category: 'cerimonias' },
  { photo: photos.buqueRosa, category: 'buques' },
  { photo: photos.salaoBanquete, category: 'outros' },
  { photo: photos.sobremesa, category: 'xv-anos' },
  { photo: photos.aliancas, category: 'casamentos' },
];
