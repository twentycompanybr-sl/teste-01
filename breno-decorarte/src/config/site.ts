/**
 * CONFIGURAÇÃO CENTRAL DO SITE — Breno Decorarte
 * ------------------------------------------------------------
 * Todos os dados comerciais ficam aqui. Preencha apenas com
 * informações confirmadas pela empresa. Campos vazios ('') são
 * ocultados automaticamente no site.
 */
export interface SiteConfig {
  name: string;
  tagline: string;
  yearsOfExperience: number;
  url: string;
  whatsapp: string;
  instagram: string;
  email: string;
  city: string;
  state: string;
  serviceArea: string;
  address: string;
  mapEmbedUrl: string;
  demo: boolean;
}

export const site: SiteConfig = {
  name: 'Breno Decorarte',
  tagline: 'Decoração de eventos',
  yearsOfExperience: 15,

  /**
   * URL pública definitiva, sem barra no final (ex.: 'https://www.seudominio.com.br').
   * Ativa canonical, Open Graph absoluto e sitemap.xml. Deixe '' até o domínio existir.
   */
  url: '',

  /**
   * WhatsApp comercial — somente dígitos, com DDI + DDD.
   * Exemplo de formato: '55' + DDD + número. Deixe '' até confirmar.
   */
  whatsapp: '',

  /** Usuário do Instagram oficial, sem @. Ex.: 'brenodecorarte' (a confirmar). */
  instagram: '',

  /** E-mail comercial (opcional). */
  email: '',

  /** SEO local — cidade e região de atendimento. */
  city: '',
  state: '',
  serviceArea: '',

  /** Endereço completo (opcional — só exibido se preenchido). */
  address: '',

  /**
   * URL de incorporação do Google Maps (Compartilhar › Incorporar mapa › copiar o src).
   * Só exibido quando a localização for confirmada.
   */
  mapEmbedUrl: '',


  /**
   * Modo demonstração: exibe avisos discretos de que as fotografias são
   * ilustrativas e de que dados de contato ainda não foram configurados.
   * Altere para false quando as fotos reais e os contatos forem inseridos.
   */
  demo: true,
};

export const hasWhatsApp = site.whatsapp.replace(/\D/g, '').length >= 10;
export const instagramUrl = site.instagram ? `https://www.instagram.com/${site.instagram}/` : '';

/** Texto de localização para SEO: "em Cidade – UF" ou vazio. */
export const locationSuffix = site.city ? ` em ${site.city}${site.state ? ` – ${site.state}` : ''}` : '';

/** Monta o link do WhatsApp. Sem número configurado, abre o WhatsApp para o visitante escolher o contato. */
export function whatsappLink(message?: string): string {
  const text = message ? `text=${encodeURIComponent(message)}` : '';
  if (hasWhatsApp) {
    return `https://wa.me/${site.whatsapp.replace(/\D/g, '')}${text ? `?${text}` : ''}`;
  }
  return `https://api.whatsapp.com/send${text ? `?${text}` : ''}`;
}

export function formatPhone(digits: string): string {
  const d = digits.replace(/\D/g, '');
  const m = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : d;
}
