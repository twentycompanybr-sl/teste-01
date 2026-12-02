import type { Photo } from './images';

/**
 * DEPOIMENTOS
 * ------------------------------------------------------------
 * Insira SOMENTE depoimentos reais, autorizados pelos clientes.
 * - `rating`: preencha apenas quando a nota for comprovável
 *   (ex.: avaliação publicada no Google). Caso contrário, omita.
 * - `source`: origem do depoimento (ex.: 'Google', 'Instagram', 'WhatsApp').
 * - `photo`: foto do evento, se houver autorização.
 *
 * Exemplo:
 * {
 *   name: 'Nome do cliente',
 *   event: 'Casamento',
 *   text: 'Texto do depoimento...',
 *   rating: 5,
 *   source: 'Google',
 *   photo: photos.mesaLonga,
 * },
 */
export interface Testimonial {
  name: string;
  event?: string;
  text: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  source?: string;
  photo?: Photo;
}

export const testimonials: Testimonial[] = [];
