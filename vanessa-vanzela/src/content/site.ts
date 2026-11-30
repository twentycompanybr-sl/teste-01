/**
 * CONTEÚDO DO SITE — Dra. Vanessa Vanzela
 * ------------------------------------------------------------------
 * Tudo o que aparece no site é editado aqui: textos, links, fotografias,
 * resultados (antes e depois), depoimentos e perguntas frequentes.
 *
 * FOTOGRAFIAS
 *   Coloque os arquivos em `public/img/` e informe o caminho no campo
 *   `src` (ex.: '/img/hero.webp'). Enquanto `src` estiver vazio, o site
 *   mostra uma moldura elegante no lugar da foto, com uma etiqueta
 *   indicando a imagem esperada. Veja `public/img/LEIA-ME.md`.
 *
 * TEXTOS MARCADOS COM ✎
 *   São textos-base que precisam ser revisados ou escritos pela
 *   Dra. Vanessa antes da publicação. Nenhuma informação técnica,
 *   formação, prêmio, resultado ou depoimento foi inventado.
 */

export type Img = {
  /** Caminho da imagem em /public (ex.: '/img/hero.webp'). Vazio = moldura reservada. */
  src?: string
  /** Texto alternativo (acessibilidade e SEO). */
  alt: string
  /** Etiqueta exibida na moldura enquanto a foto não é inserida. */
  slot: string
  /** Proporção da foto real (largura / altura), usada para evitar saltos de layout. */
  ratio?: number
}

/* ------------------------------------------------------------------ */
/* Dados oficiais                                                      */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Dra. Vanessa Vanzela',
  shortName: 'Vanessa Vanzela',
  profession: 'Cirurgiã-Dentista',
  specialty: 'Harmonização Orofacial',
  cro: 'CRO-MG 43826',
  clinic: 'Vanzela Clinic Concept',
}

export const links = {
  whatsapp: 'https://wa.me/message/PP22N447SZUAL1',
  instagram: 'https://www.instagram.com/vanessa.vanzela/',
  instagramHandle: '@vanessa.vanzela',
  maps: 'https://www.google.com/maps/search/?api=1&query=Avenida+Carlos+Chagas+293+Ipatinga+MG+35162-359',
  mapsEmbed:
    'https://maps.google.com/maps?q=Avenida%20Carlos%20Chagas%2C%20293%2C%20Ipatinga%20-%20MG%2C%2035162-359&z=16&hl=pt-BR&output=embed',
  /**
   * ✎ Link do perfil no Google (avaliações). Quando houver o link do
   * Perfil da Empresa no Google, substitua aqui.
   */
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=Dra+Vanessa+Vanzela+Ipatinga',
}

export const address = {
  street: 'Avenida Carlos Chagas, 293',
  city: 'Ipatinga',
  state: 'MG',
  zip: '35162-359',
  country: 'Brasil',
}

export const nav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Procedimentos', href: '#procedimentos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato', href: '#contato' },
]

/* ------------------------------------------------------------------ */
/* Fotografias principais                                              */
/* ------------------------------------------------------------------ */

export const photos = {
  hero: { src: '/img/dra-vanessa-retrato.webp', alt: 'Dra. Vanessa Vanzela, cirurgiã-dentista em Ipatinga', slot: 'Retrato principal · Dra. Vanessa', ratio: 4 / 5 },
  about: { src: '/img/dra-vanessa-editorial.webp', alt: 'Retrato da Dra. Vanessa Vanzela', slot: 'Retrato editorial · Dra. Vanessa', ratio: 4 / 5 },
  /** Foto pequena sobreposta na seção Sobre. Só aparece quando houver foto. */
  aboutDetail: { src: '', alt: 'Detalhe do atendimento da Dra. Vanessa Vanzela', slot: 'Detalhe · atendimento', ratio: 1 },
  bocaDaVanzela: { src: '', alt: 'Técnica Boca da Vanzela', slot: 'Destaque · Boca da Vanzela', ratio: 4 / 5 },
  faceOn: { src: '/img/resultados/caso-02-faceon-depois.webp', alt: 'Paciente após o Método FaceON', slot: 'Destaque · Método FaceON', ratio: 3 / 4 },
  finalCta: { src: '/img/dra-vanessa-horizontal.webp', alt: 'Retrato da Dra. Vanessa Vanzela', slot: 'Retrato horizontal · Dra. Vanessa', ratio: 16 / 9 },
} satisfies Record<string, Img>

/* ------------------------------------------------------------------ */
/* Apresentação                                                         */
/* ------------------------------------------------------------------ */

export const about = {
  eyebrow: 'Sobre a Dra. Vanessa',
  title: ['Beleza com identidade.', 'Ciência com propósito.'],
  /** ✎ Texto-base. Revisar com a Dra. Vanessa. */
  paragraphs: [
    'Cada rosto conta uma história. O trabalho da Dra. Vanessa Vanzela parte desse princípio: valorizar a beleza que já existe em cada pessoa, com planejamento individual e um cuidado atento em cada etapa.',
    'Na harmonização orofacial, ela busca realçar os traços de cada paciente, respeitando sua individualidade, para que o resultado converse com quem você é.',
  ],
  credentials: [
    { label: 'Cirurgiã-dentista', detail: 'CRO-MG 43826' },
    { label: 'Especialista em Harmonização Orofacial', detail: 'HOF' },
    { label: 'Criadora do método FaceON', detail: 'Método autoral' },
    { label: 'Criadora da técnica Boca da Vanzela', detail: 'Técnica autoral' },
  ],
  signature: 'Vanessa Vanzela',
}

/* ------------------------------------------------------------------ */
/* Procedimentos                                                        */
/* ------------------------------------------------------------------ */

export type Procedure = {
  id: string
  name: string
  kicker: string
  /** Descrição curta do cartão. */
  summary: string
  /** ✎ Texto detalhado exibido na janela "Conhecer". Preencher com a Dra. Vanessa. */
  details: string[]
  image: Img
}

const pendingDetail =
  'As informações detalhadas sobre este procedimento serão apresentadas aqui pela Dra. Vanessa. A indicação é sempre definida em avaliação individual.'

export const procedures: Procedure[] = [
  {
    id: 'harmonizacao-orofacial',
    name: 'Harmonização Orofacial',
    kicker: 'Equilíbrio facial',
    summary: 'Um planejamento personalizado para valorizar a harmonia dos seus traços.',
    details: [
      'A harmonização orofacial reúne procedimentos que buscam o equilíbrio estético da face, sempre a partir de um planejamento individual.',
      pendingDetail,
    ],
    image: { src: '/img/resultados/caso-01-depois.webp', alt: 'Paciente após harmonização orofacial', slot: 'Harmonização Orofacial', ratio: 3 / 4 },
  },
  {
    id: 'preenchimento-labial',
    name: 'Preenchimento Labial',
    kicker: 'Lábios',
    summary: 'Contorno e volume pensados para a sua face, com naturalidade.',
    details: [
      'O preenchimento labial é planejado de acordo com as características de cada rosto e com os desejos de cada paciente.',
      pendingDetail,
    ],
    image: { src: '/img/resultados/caso-06-labios-depois.webp', alt: 'Lábios de paciente após o procedimento', slot: 'Preenchimento Labial', ratio: 3 / 4 },
  },
  {
    id: 'faceon',
    name: 'Método FaceON',
    kicker: 'Método autoral',
    summary: 'O método criado pela Dra. Vanessa Vanzela.',
    details: ['O FaceON é um método autoral criado pela Dra. Vanessa Vanzela.', pendingDetail],
    image: { src: '/img/resultados/caso-02-faceon-depois.webp', alt: 'Paciente após o Método FaceON', slot: 'Método FaceON', ratio: 3 / 4 },
  },
  {
    id: 'lifton',
    name: 'LiftON',
    kicker: 'Protocolo',
    summary: 'Conheça o LiftON em uma avaliação com a Dra. Vanessa.',
    details: [pendingDetail],
    image: { src: '', alt: 'LiftON', slot: 'LiftON', ratio: 3 / 4 },
  },
  {
    id: 'peptideos',
    name: 'Tratamentos com Peptídeos',
    kicker: 'Peptídeos',
    summary: 'Tratamentos com peptídeos, indicados após avaliação individual.',
    details: [pendingDetail],
    image: { src: '', alt: 'Tratamentos com peptídeos', slot: 'Tratamentos com Peptídeos', ratio: 3 / 4 },
  },
  {
    id: 'faciais-personalizados',
    name: 'Tratamentos Faciais Personalizados',
    kicker: 'Sob medida',
    summary: 'Protocolos desenhados a partir das necessidades da sua pele e do seu rosto.',
    details: [pendingDetail],
    image: { src: '', alt: 'Tratamentos faciais personalizados', slot: 'Tratamentos Faciais', ratio: 3 / 4 },
  },
  {
    id: 'outros',
    name: 'Outros Procedimentos',
    kicker: 'Consulte',
    summary: 'Outros procedimentos realizados pela Dra. Vanessa. Fale com a equipe.',
    details: [
      '✎ Liste aqui os demais procedimentos realizados pela Dra. Vanessa.',
      'Para saber se um procedimento específico é realizado, entre em contato pelo WhatsApp.',
    ],
    image: { src: '', alt: 'Outros procedimentos', slot: 'Outros procedimentos', ratio: 3 / 4 },
  },
]

/* ------------------------------------------------------------------ */
/* Resultados — Antes e Depois                                          */
/* ------------------------------------------------------------------ */

export const resultCategories = ['Lábios', 'Harmonização Facial', 'FaceON', 'Outros procedimentos'] as const
export type ResultCategory = (typeof resultCategories)[number]

export type ResultCase = {
  category: ResultCategory
  title: string
  before: Img
  after: Img
  /** Confirme que o(a) paciente autorizou a publicação por escrito. */
  authorized: boolean
  note?: string
  /** Enquadramento das fotos no cartão (object-position), ex.: '50% 40%'. */
  focus?: string
}

/**
 * ✎ Inclua aqui SOMENTE fotografias reais, autorizadas por escrito pelo(a)
 * paciente. Exemplo:
 *
 * {
 *   category: 'Lábios',
 *   title: 'Preenchimento labial',
 *   before: { src: '/img/resultados/labios-01-antes.webp', alt: 'Lábios antes do procedimento', slot: '' },
 *   after:  { src: '/img/resultados/labios-01-depois.webp', alt: 'Lábios depois do procedimento', slot: '' },
 *   authorized: true,
 * },
 *
 * Casos com `authorized: false` não são exibidos.
 * Enquanto a lista estiver vazia, o site mostra molduras reservadas.
 */
const r = (n: string, cat: ResultCategory, title: string, focus: string): ResultCase => ({
  focus,
  category: cat,
  title,
  before: { src: `/img/resultados/${n}-antes.webp`, alt: `${title}: antes`, slot: 'Antes' },
  after: { src: `/img/resultados/${n}-depois.webp`, alt: `${title}: depois`, slot: 'Depois' },
  authorized: true, // ✎ confirmar autorização escrita de cada paciente
})

/** ✎ Confirmar com a Dra. Vanessa a categoria e o nome do procedimento de cada caso. */
export const results: ResultCase[] = [
  r('caso-02-faceon', 'FaceON', 'Método FaceON', '50% 50%'),
  r('caso-06-labios', 'Lábios', 'Lábios', '50% 30%'),
  r('caso-01', 'Harmonização Facial', 'Harmonização facial', '50% 46%'),
  r('caso-08-labios', 'Lábios', 'Lábios', '50% 45%'),
  r('caso-07', 'Harmonização Facial', 'Harmonização facial', '50% 60%'),
  r('caso-04', 'Lábios', 'Lábios', '50% 30%'),
  r('caso-05', 'Harmonização Facial', 'Harmonização facial · perfil', '50% 62%'),
  r('caso-03', 'Harmonização Facial', 'Harmonização facial', '50% 72%'),
]

export const resultsDisclaimer =
  'Imagens publicadas com autorização expressa dos pacientes, conforme as normas do Conselho Federal de Odontologia. Os resultados variam de pessoa para pessoa e dependem de avaliação individual. Responsável técnica: Dra. Vanessa Vanzela · Cirurgiã-Dentista · CRO-MG 43826.'

/* ------------------------------------------------------------------ */
/* Galeria editorial                                                    */
/* ------------------------------------------------------------------ */

export const gallery: Img[] = [
  { src: '/img/dra-vanessa-editorial.webp', alt: 'Retrato da Dra. Vanessa Vanzela', slot: 'Retrato', ratio: 1206 / 1484 },
  { src: '', alt: 'Bastidores do atendimento', slot: 'Bastidores', ratio: 4 / 3 },
  { src: '', alt: 'Ambiente da clínica', slot: 'Ambiente', ratio: 1 },
  { src: '/img/dra-vanessa-estudio.webp', alt: 'Retrato da Dra. Vanessa Vanzela', slot: 'Retrato', ratio: 1206 / 1444 },
  { src: '/img/dra-vanessa-retrato.webp', alt: 'Retrato da Dra. Vanessa Vanzela em estúdio', slot: 'Retrato', ratio: 1206 / 1545 },
]

/* ------------------------------------------------------------------ */
/* Métodos exclusivos                                                   */
/* ------------------------------------------------------------------ */

export const methods = {
  boca: {
    eyebrow: 'Técnica autoral',
    name: 'Boca da Vanzela',
    lead: 'Uma técnica criada pela Dra. Vanessa Vanzela.',
    /** ✎ Texto explicativo a ser escrito pela Dra. Vanessa. */
    body: [] as string[],
    pending: 'Em breve, a Dra. Vanessa apresenta aqui a história e a proposta da técnica Boca da Vanzela.',
  },
  faceon: {
    eyebrow: 'Método autoral',
    name: 'FaceON',
    lead: 'Um método criado pela Dra. Vanessa Vanzela.',
    /** ✎ Conceito, abordagem e proposta: preencher com a Dra. Vanessa. */
    pillars: [
      { title: 'Conceito', text: '' },
      { title: 'Abordagem', text: '' },
      { title: 'Proposta', text: '' },
    ],
    pending: 'Texto em preparação pela Dra. Vanessa.',
  },
}

/* ------------------------------------------------------------------ */
/* Depoimentos                                                          */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  /** Nome ou identificação autorizada (ex.: "M. S."). */
  name: string
  text: string
  /** Foto ou avatar, somente quando autorizado. */
  photo?: string
  /** Ex.: 'Outubro de 2026'. */
  date?: string
  /** Ex.: 'Google', 'Instagram'. */
  source?: string
}

/**
 * ✎ Adicione somente depoimentos reais, com autorização de publicação.
 * Enquanto a lista estiver vazia, a seção convida a ver as avaliações no Google.
 */
export const testimonials: Testimonial[] = [
  {
    name: 'Paciente',
    source: 'WhatsApp',
    text: 'Estou impressionada com o quanto ficou bom! Ficou muito além do que eu imaginava. Você é uma profissional de excelência, extremamente talentosa e dedicada. Dá para ver o carinho, o cuidado e a competência em cada detalhe. Parabéns pelo seu trabalho!',
  },
  {
    name: 'M. L.',
    source: 'Instagram',
    text: 'Definitivamente sou uma nova mulher, e não digo isso apenas por estética, mas sim porque você é uma mulher incrível! Sabe o quanto eu te admiro em todos os aspectos, tanto profissional quanto no pessoal.',
  },
  {
    name: 'Paciente',
    source: 'WhatsApp',
    text: 'Quero agradecer pelo atendimento impecável que recebi aí hoje, quanto carinho, atenção e muito profissionalismo. Essa clínica não é só uma clínica, aí é um lugar de cura, onde pude me sentir muito renovada (…) fui fazer um procedimento e cheguei em casa leve e renovada. Obrigada por tudo.',
  },
]

/* ------------------------------------------------------------------ */
/* Experiência na clínica                                               */
/* ------------------------------------------------------------------ */

export const clinic = {
  photos: [
    { src: '', alt: 'Recepção da clínica', slot: 'Recepção', ratio: 4 / 5 },
    { src: '/img/dra-vanessa-atendimento.webp', alt: 'Dra. Vanessa Vanzela em seu consultório', slot: 'Sala de atendimento', ratio: 4 / 5 },
    { src: '', alt: 'Detalhes do ambiente', slot: 'Detalhes do ambiente', ratio: 4 / 5 },
  ] satisfies Img[],
  values: [
    { title: 'Acolhimento', text: 'Calma, escuta e atenção desde o primeiro contato.' },
    { title: 'Conforto', text: 'Um ambiente pensado para que você se sinta à vontade em cada visita.' },
    { title: 'Privacidade', text: 'Atendimento reservado, com respeito à sua história e às suas escolhas.' },
    { title: 'Profissionalismo', text: 'Cuidado técnico e responsável em cada etapa do atendimento.' },
    { title: 'Atenção individualizada', text: 'Cada plano é único, porque cada rosto é único.' },
  ],
}

/* ------------------------------------------------------------------ */
/* Perguntas frequentes                                                 */
/* ------------------------------------------------------------------ */

/** ✎ Respostas editáveis. Revisar com a Dra. Vanessa. */
export const faq = [
  {
    q: 'Como funciona a avaliação?',
    a: 'A avaliação é o primeiro encontro com a Dra. Vanessa. É o momento de conversar sobre o que você deseja, conhecer suas expectativas e analisar suas características com calma. A partir dela, a Dra. Vanessa apresenta as possibilidades adequadas ao seu caso.',
  },
  {
    q: 'Como agendar uma consulta?',
    a: 'O agendamento é feito pelo WhatsApp oficial. Basta tocar em "Agendar consulta" em qualquer parte do site. Você também pode enviar uma mensagem pelo formulário de contato.',
  },
  {
    q: 'Quais procedimentos são realizados?',
    a: 'Harmonização orofacial, preenchimento labial, método FaceON, LiftON, tratamentos com peptídeos, tratamentos faciais personalizados e outros procedimentos. Para saber mais sobre um procedimento específico, fale com a equipe.',
  },
  {
    q: 'Como saber qual procedimento é indicado para mim?',
    a: 'A indicação só pode ser feita em avaliação individual, presencial, com a Dra. Vanessa. Cada rosto tem características próprias, por isso não indicamos procedimentos à distância.',
  },
  {
    q: 'Onde fica a clínica?',
    a: 'Avenida Carlos Chagas, 293, Ipatinga – MG, CEP 35162-359. Na seção Localização você encontra o mapa e o botão "Como chegar", que abre a rota no seu celular.',
  },
  {
    q: 'Como entrar em contato?',
    a: 'Pelo WhatsApp oficial, pelo Instagram @vanessa.vanzela ou pelo formulário de contato deste site.',
  },
]

/* ------------------------------------------------------------------ */
/* SEO                                                                  */
/* ------------------------------------------------------------------ */

export const seo = {
  title: 'Dra. Vanessa Vanzela | Harmonização Orofacial em Ipatinga',
  description:
    'Conheça o trabalho da Dra. Vanessa Vanzela, cirurgiã-dentista e profissional de Harmonização Orofacial em Ipatinga – MG.',
}
