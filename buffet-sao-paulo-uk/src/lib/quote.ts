import { site } from '../config/site';

export interface QuoteForm {
  nome: string;
  whatsapp: string;
  email: string;
  evento: string;
  servico: string;
  data: string;
  local: string;
  convidados: string;
  descricao: string;
}

export const emptyQuote: QuoteForm = {
  nome: '',
  whatsapp: '',
  email: '',
  evento: '',
  servico: '',
  data: '',
  local: '',
  convidados: '',
  descricao: '',
};

export type QuoteErrors = Partial<Record<keyof QuoteForm, string>>;

/** Máscara de telefone: formato britânico (07xxx xxxxxx) ou internacional (+...). */
export function maskPhone(v: string): string {
  const intl = v.trim().startsWith('+');
  const d = v.replace(/\D/g, '').slice(0, 15);
  if (intl) return `+${d}`;
  if (d.startsWith('0') && d.length > 5) return `${d.slice(0, 5)} ${d.slice(5, 11)}`;
  return d;
}

export function todayISO(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export function validateQuote(f: QuoteForm): QuoteErrors {
  const e: QuoteErrors = {};
  if (f.nome.trim().split(/\s+/).length < 2) e.nome = 'Informe seu nome completo.';
  const digits = f.whatsapp.replace(/\D/g, '');
  if (digits.length < 10) e.whatsapp = 'Informe um número de WhatsApp válido.';
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Informe um e-mail válido.';
  if (!f.evento) e.evento = 'Selecione o tipo de evento.';
  if (!f.data) e.data = 'Informe a data desejada.';
  else if (f.data < todayISO()) e.data = 'A data precisa ser futura.';
  if (!f.local.trim()) e.local = 'Informe a cidade e o local do evento.';
  if (f.convidados && (!/^\d+$/.test(f.convidados) || Number(f.convidados) < 1)) e.convidados = 'Informe um número válido.';
  return e;
}

const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}/${m}/${y}` : iso;
};

/** Monta a mensagem organizada que será enviada ao WhatsApp comercial. */
export function buildQuoteMessage(f: QuoteForm): string {
  const lines = [
    `Olá, ${site.name}! Gostaria de solicitar um orçamento de buffet.`,
    '',
    '*SOLICITAÇÃO DE ORÇAMENTO*',
    '',
    `*Nome:* ${f.nome.trim()}`,
    `*WhatsApp:* ${f.whatsapp}`,
    f.email.trim() ? `*E-mail:* ${f.email.trim()}` : null,
    `*Tipo de evento:* ${f.evento}`,
    f.servico ? `*Serviço de interesse:* ${f.servico}` : null,
    `*Data desejada:* ${fmtDate(f.data)}`,
    `*Cidade e local:* ${f.local.trim()}`,
    f.convidados ? `*Convidados (estimativa):* ${f.convidados}` : null,
    f.descricao.trim() ? `\n*Detalhes do menu:*\n${f.descricao.trim()}` : null,
    '',
    '_Enviado pelo site_',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}
