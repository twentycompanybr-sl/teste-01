/**
 * BIBLIOTECA DE FOTOGRAFIAS
 * ------------------------------------------------------------
 * Cada foto existe em /public/images/<arquivo>-800.webp e -1600.webp.
 *
 * Para usar fotos reais do Buffet São Paulo:
 *   1. Gere as duas larguras (800 e 1600 px, formato .webp) com o mesmo nome base;
 *   2. Coloque-as em /public/images;
 *   3. Cadastre (ou substitua) a entrada abaixo com `illustrative: false`.
 *
 * `illustrative: true` = imagem de banco usada apenas na demonstração.
 */
export interface Photo {
  file: string;
  width: number;
  height: number;
  alt: string;
  illustrative: boolean;
  /** Ponto focal para recortes (CSS object-position). */
  focus?: string;
}

const p = (file: string, width: number, height: number, alt: string, focus?: string): Photo => ({
  file,
  width,
  height,
  alt,
  illustrative: true,
  focus,
});

export const photos = {
  buffet: p('buffet-bandejas', 2400, 1600, 'Mesa de buffet com bandejas de pratos quentes e saladas'),
  banquete: p('mesa-banquete', 2400, 1600, 'Mesa farta vista de cima, com diversos pratos para compartilhar'),
  mesaAoArLivre: p('mesa-ao-ar-livre', 2400, 1597, 'Mesa posta ao ar livre com pratos coloridos e convidados'),
  jantarAmigos: p('jantar-amigos', 2400, 1600, 'Convidados reunidos em volta de uma mesa servida'),
  brinde: p('brinde', 2400, 1600, 'Convidados brindando com taças de vinho'),
  mesaCompartilhada: p('mesa-compartilhada', 2400, 1600, 'Mesa comprida com petiscos e pratos para compartilhar'),
  pratoJantar: p('prato-jantar', 2400, 1600, 'Prato servido em jantar com taças e convidados ao fundo'),
  chef: p('chef-cozinha', 2400, 1600, 'Chef preparando pratos em cozinha profissional', 'center 40%'),
  pasteis: p('pasteis', 2400, 1600, 'Salgados fritos e crocantes servidos em tábua'),
  frangoFrito: p('frango-frito', 2400, 1600, 'Porção de frango empanado e crocante'),
  bruschettas: p('bruschettas', 2400, 1868, 'Canapés de pão com coberturas variadas'),
  miniTortas: p('mini-tortas', 2400, 3001, 'Mini tortas individuais em travessa'),
  almondegas: p('almondegas', 2400, 3613, 'Almôndegas servidas sobre folhas verdes'),
  miniHamburgueres: p('mini-hamburgueres', 2400, 3000, 'Mini hambúrgueres para festa'),
  espetinhos: p('espetinhos', 2400, 3600, 'Espetinhos grelhados com molhos'),
  carneFatiada: p('carne-fatiada', 2400, 1600, 'Carne assada sendo fatiada na tábua'),
  costela: p('costela', 2400, 1602, 'Costela assada servida em tábua com acompanhamentos'),
  tabuaFrios: p('tabua-frios', 2400, 1600, 'Tábua de frios com queijos, embutidos, frutas e pães'),
  pizza: p('pizza', 2400, 2900, 'Pizza artesanal fatiada'),
  boloChocolate: p('bolo-chocolate', 2400, 1765, 'Bolo de chocolate com cobertura e confeitos'),
  boloFrutas: p('bolo-frutas-vermelhas', 2400, 1600, 'Bolo de aniversário decorado com frutas vermelhas'),
  nakedCake: p('naked-cake', 2400, 2770, 'Bolo de chocolate em camadas com frutas'),
  tiramisu: p('tiramisu', 2400, 3199, 'Fatia de tiramisu servida à mesa'),
  cupcakes: p('cupcakes', 2400, 3600, 'Cupcakes decorados com chantilly e morango'),
  tacinhasMorango: p('tacinhas-morango', 2400, 3600, 'Sobremesas individuais em tacinhas com morangos'),
  tortinhasFrutas: p('tortinhas-frutas', 2400, 3600, 'Tortinhas de frutas vistas de cima'),
  tortaLimao: p('torta-limao', 2400, 3600, 'Torta de limão com merengue'),
  presentes: p('presentes', 2400, 1600, 'Caixas de presente com laços'),
  caixaPresente: p('caixa-presente', 2400, 1659, 'Caixa de presente rosa com laço dourado'),
  cestaPaes: p('cesta-paes', 2400, 1350, 'Cesta com pães artesanais variados'),
  tabuaRustica: p('tabua-rustica', 2400, 2792, 'Composição rústica com queijos, frutas e pães'),
  drinkServido: p('drink-servido', 2400, 1603, 'Drink sendo servido em copo baixo com gelo'),
  coquetel: p('coquetel', 2400, 1600, 'Coquetel decorado com ervas em ambiente escuro'),
  drinksFrutas: p('drinks-frutas', 2400, 2951, 'Drinks de frutas vermelhas com limão'),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const src = (photo: Photo, w: 800 | 1600 = 1600) => `/images/${photo.file}-${w}.webp`;
export const srcSet = (photo: Photo) => `/images/${photo.file}-800.webp 800w, /images/${photo.file}-1600.webp 1600w`;
