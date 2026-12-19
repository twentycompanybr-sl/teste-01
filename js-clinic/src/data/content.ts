import procedures from './procedures.json'

export type Category = 'facial' | 'sorriso'
export type Procedure = (typeof procedures)[number] & { category: Category }

export const PROCEDURES = procedures as Procedure[]
export const CATEGORIES: { id: Category; label: string; title: string }[] = [
  { id: 'facial', label: 'Estética facial e corporal', title: 'Estética facial e corporal' },
  { id: 'sorriso', label: 'Estética do sorriso e odontologia', title: 'Estética do sorriso e odontologia' },
]

export const img = (name: string) => `/img/${name}.webp`
/** Imagens com versão reduzida (-sm) para telas pequenas */
const HAS_SM = new Set([
  'dra-josiane-clinica', 'dra-josiane-retrato', 'dra-josiane-cirurgia-dentista', 'dra-josiane-atendimento',
  'consultorio', 'resultado-botox-1', 'resultado-botox-2', 'resultado-labios-1', 'resultado-labios-2',
  'resultado-diastema', 'resultado-facetas',
])
export const srcSet = (name: string) =>
  HAS_SM.has(name) ? `/img/${name}-sm.webp 640w, /img/${name}.webp 1200w` : undefined

/** Resultados reais enviados pela clínica. Adicione novas fotos autorizadas aqui. */
export type ResultCategory = 'botox' | 'labios' | 'sorriso'
export const RESULT_FILTERS: { id: ResultCategory | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'botox', label: 'Botox' },
  { id: 'labios', label: 'Lábios' },
  { id: 'sorriso', label: 'Sorriso' },
]
export const RESULTS: { image: string; category: ResultCategory; title: string; alt: string }[] = [
  { image: 'resultado-botox-1', category: 'botox', title: 'Botox · região frontal', alt: 'Antes e depois de aplicação de botox na testa, paciente masculino' },
  { image: 'resultado-labios-2', category: 'labios', title: 'Lábios · perfil', alt: 'Antes e depois de procedimento nos lábios, vista de perfil' },
  { image: 'resultado-diastema', category: 'sorriso', title: 'Sorriso · fechamento de espaços', alt: 'Antes e depois do sorriso com fechamento de espaço entre os dentes da frente' },
  { image: 'resultado-botox-2', category: 'botox', title: 'Botox · região glabelar', alt: 'Antes e depois de aplicação de botox entre as sobrancelhas' },
  { image: 'resultado-facetas', category: 'sorriso', title: 'Sorriso · estética dental', alt: 'Antes e depois de tratamento estético do sorriso' },
  { image: 'resultado-labios-1', category: 'labios', title: 'Lábios · contorno e volume', alt: 'Antes e depois de procedimento nos lábios, em dois ângulos' },
]

/** Depoimentos: inserir SOMENTE avaliações reais e autorizadas pelos pacientes. */
export const TESTIMONIALS: { name: string; text: string; procedure?: string }[] = []

/** Sobre a Dra. Josiane: preencher com informações confirmadas por ela. */
export const DOCTOR = {
  bio: [] as string[],
  education: [] as string[],
  specializations: [] as string[],
  qualifications: [] as string[],
}

export const SPACES: { image: string; title: string; alt: string }[] = [
  { image: 'consultorio', title: 'Consultório', alt: 'Consultório odontológico da JS Clinic com espelho iluminado e logo em dourado' },
  { image: 'recepcao', title: 'Recepção', alt: 'Recepção da JS Clinic com poltronas claras e logo na parede' },
  { image: 'lounge', title: 'Detalhes', alt: 'Mesa de apoio com bandeja dourada, café e decoração' },
  { image: 'sala-atendimento', title: 'Sala de atendimento', alt: 'Sala de atendimento com janela ampla e vista da cidade' },
  { image: 'espelho', title: 'Ambientes', alt: 'Espelho orgânico com iluminação indireta em painel de madeira' },
  { image: 'dra-josiane-atendimento', title: 'Atendimento', alt: 'Dra. Josiane Sales durante um atendimento de estética facial' },
]
