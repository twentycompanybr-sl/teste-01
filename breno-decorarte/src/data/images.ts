/**
 * BIBLIOTECA DE FOTOGRAFIAS
 * ------------------------------------------------------------
 * Cada foto existe em /public/images/<arquivo>-800.webp e -1600.webp.
 *
 * Para usar fotos reais da Breno Decorarte:
 *   1. Gere as duas larguras (800 e 1600 px, formato .webp) com o mesmo nome base;
 *   2. Coloque-as em /public/images;
 *   3. Cadastre (ou substitua) a entrada abaixo com `illustrative: false`.
 *
 * `illustrative: true` = imagem de banco usada apenas na demonstração.
 * Ela recebe a legenda "Imagem ilustrativa" no portfólio e no visualizador.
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
  heroSalao: p('salao-cortinas-lustre', 2400, 1597, 'Salão de festas com tecidos suspensos, lustre e luzes quentes preparado para um casamento'),
  mesaLonga: p('mesa-longa-flores', 2400, 1602, 'Mesa longa de convidados com arranjos florais baixos e taças de cristal'),
  mesasArranjos: p('mesas-arranjos-florais', 2400, 1600, 'Mesas de recepção com toalhas brancas e arranjos florais em tons suaves'),
  centroDeMesa: p('centro-de-mesa-velas', 2400, 3600, 'Centro de mesa com rosas em tons de rosa e velas altas'),
  mesaPosta: p('mesa-posta-elegante', 2400, 1600, 'Mesa posta com cadeiras douradas, taças e arranjo de rosas pêssego'),
  aliancasPeonias: p('aliancas-peonias', 2400, 1600, 'Alianças sobre peônias rosadas'),
  aliancas: p('aliancas-detalhe', 2400, 1600, 'Detalhe de alianças douradas sobre a mesa'),
  corredor: p('corredor-arranjos', 2400, 1602, 'Corredor de cerimônia ao ar livre com arranjos de flores em pedestais', 'center 60%'),
  cadeirasNoivos: p('cadeiras-noivos-jardim', 2400, 1600, 'Cadeiras dos noivos decoradas com flores em gramado à beira do lago'),
  gazebo: p('gazebo-cerimonia', 2400, 3600, 'Gazebo clássico decorado com flores para cerimônia no jardim'),
  placa: p('placa-mr-mrs', 2400, 1600, 'Placa de madeira com a inscrição Mr & Mrs entre galhos floridos'),
  maosBuque: p('maos-buque', 2400, 1600, 'Mãos dos noivos com alianças sobre buquê de rosas pêssego'),
  baloes: p('baloes-festa', 2400, 1601, 'Balões metalizados em tons variados para festa'),
  palco: p('palco-dourado', 2400, 1600, 'Salão com lustre dourado e palco decorado com flores e luzes'),
  bolo: p('bolo-floral', 2400, 3600, 'Bolo de quatro andares decorado com rosas naturais'),
  doces: p('doces-florais', 2400, 1600, 'Cupcakes decorados com flores de confeitaria'),
  sobremesa: p('sobremesa-celebracao', 2400, 1600, 'Sobremesa empratada com a frase Happy Birthday escrita em chocolate'),
  buqueColorido: p('buque-colorido', 2400, 2400, 'Buquê exuberante com rosas, flores do campo e folhagens'),
  buqueRosa: p('buque-rosa', 2400, 1600, 'Noiva segurando buquê de rosas cor-de-rosa'),
  buqueRomantico: p('buque-romantico', 2400, 1600, 'Buquê de flores em luz dourada de fim de tarde'),
  buquePessego: p('buque-pessego', 2400, 3600, 'Buquê de rosas pêssego e brancas nas mãos da noiva'),
  buqueNoiva: p('buque-noiva', 2400, 1602, 'Noiva com buquê de rosas e eucalipto ao lado do noivo'),
  brinde: p('brinde-celebracao', 2400, 1600, 'Convidados brindando em salão iluminado por cordões de luz'),
  mesaPraia: p('mesa-praia', 2400, 3600, 'Mesa longa à beira-mar com guardanapos vermelhos e varal de luzes'),
  luzes: p('luzes-festa', 2400, 1800, 'Varal de lâmpadas e bandeirolas em festa ao ar livre'),
  salaoBanquete: p('salao-banquete', 2400, 1551, 'Salão de banquete com mesas redondas e cadeiras douradas'),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const src = (photo: Photo, w: 800 | 1600 | 2400 = 1600) => `/images/${photo.file}-${w}.webp`;
export const srcSet = (photo: Photo) => `/images/${photo.file}-800.webp 800w, /images/${photo.file}-1600.webp 1600w`;
