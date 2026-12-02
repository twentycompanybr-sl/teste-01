import { site } from '../config/site';

export interface QuoteForm {
  nome: string;
  whatsapp: string;
  email: string;
  evento: string;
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
  data: '',
  local: '',
  convidados: '',
  descricao: '',
};

export type QuoteErrors = Partial<Record<keyof QuoteForm, string>>;

export function maskPhone(v: string): string {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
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
  if (digits.length < 10) e.whatsapp = 'Informe um WhatsApp válido com DDD.';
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
    `Olá, ${site.name}! Gostaria de solicitar um orçamento de decoração.`,
    '',
    '*SOLICITAÇÃO DE ORÇAMENTO*',
    '',
    `*Nome:* ${f.nome.trim()}`,
    `*WhatsApp:* ${f.whatsapp}`,
    f.email.trim() ? `*E-mail:* ${f.email.trim()}` : null,
    `*Tipo de evento:* ${f.evento}`,
    `*Data desejada:* ${fmtDate(f.data)}`,
    `*Cidade e local:* ${f.local.trim()}`,
    f.convidados ? `*Convidados (estimativa):* ${f.convidados}` : null,
    f.descricao.trim() ? `\n*Sobre o projeto:*\n${f.descricao.trim()}` : null,
    '',
    '_Enviado pelo site_',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}
