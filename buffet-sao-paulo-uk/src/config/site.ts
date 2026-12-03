/**
 * CONFIGURAÇÃO CENTRAL DO SITE — Buffet São Paulo UK
 * ------------------------------------------------------------
 * Todos os dados comerciais ficam aqui. Preencha apenas com
 * informações confirmadas pela empresa. Campos vazios ('') são
 * ocultados automaticamente no site.
 */
export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  url: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  email: string;
  city: string;
  country: string;
  serviceArea: string;
  address: string;
  mapEmbedUrl: string;
  demo: boolean;
}

export const site: SiteConfig = {
  name: 'Buffet São Paulo UK',
  shortName: 'Buffet São Paulo',
  tagline: 'Buffet e catering para eventos',

  /**
   * URL pública definitiva, sem barra no final (ex.: 'https://www.seudominio.co.uk').
   * Ativa canonical, Open Graph absoluto e sitemap.xml. Deixe '' até o domínio existir.
   */
  url: '',

  /** WhatsApp comercial — somente dígitos, com código do país (Reino Unido = 44, sem o 0 inicial). */
  whatsapp: '447783267792',

  /** Usuário do Instagram oficial, sem @. */
  instagram: 'buffetsaopaulo_uk',

  /** Página do Facebook (URL completa, opcional). */
  facebook: '',

  /** E-mail comercial (opcional). */
  email: '',

  /** SEO local — cidade-base e região de atendimento (a confirmar). */
  city: '',
  country: 'Reino Unido',
  serviceArea: '',

  /** Endereço completo (opcional — só exibido se preenchido). */
  address: '',

  /** URL de incorporação do Google Maps. Só exibido quando a localização for confirmada. */
  mapEmbedUrl: '',

  /**
   * Modo demonstração: exibe avisos discretos de que as fotografias são ilustrativas.
   * Altere para false quando as fotos reais forem inseridas.
   */
  demo: true,
};

export const hasWhatsApp = site.whatsapp.replace(/\D/g, '').length >= 10;
export const instagramUrl = site.instagram ? `https://www.instagram.com/${site.instagram}/` : '';

/** Texto de localização para SEO: "em Cidade" ou "no Reino Unido". */
export const locationSuffix = site.city ? ` em ${site.city}` : site.country ? ` no ${site.country}` : '';

/** Monta o link do WhatsApp. Sem número configurado, abre o WhatsApp para o visitante escolher o contato. */
export function whatsappLink(message?: string): string {
  const text = message ? `text=${encodeURIComponent(message)}` : '';
  if (hasWhatsApp) {
    return `https://wa.me/${site.whatsapp.replace(/\D/g, '')}${text ? `?${text}` : ''}`;
  }
  return `https://api.whatsapp.com/send${text ? `?${text}` : ''}`;
}

/** Formata o número para exibição. Reino Unido: 447783267792 → 07783 267792. */
export function formatPhone(digits: string): string {
  const d = digits.replace(/\D/g, '');
  const uk = d.match(/^44(\d{4})(\d{6})$/);
  if (uk) return `0${uk[1]} ${uk[2]}`;
  const br = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return br ? `(${br[1]}) ${br[2]}-${br[3]}` : d;
}
