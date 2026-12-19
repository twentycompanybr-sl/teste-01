/**
 * Configurações editáveis da JS Clinic.
 * Campos marcados com TODO devem ser validados/preenchidos pela clínica.
 */
const env = import.meta.env

export const site = {
  name: 'JS Clinic',
  doctor: 'Dra. Josiane Sales',
  role: 'Cirurgiã-dentista',
  city: 'Belo Horizonte',
  state: 'MG',
  url: (env.VITE_SITE_URL as string | undefined) || 'https://www.jsclinic.com.br',

  /** Número oficial do WhatsApp (só dígitos, com 55 + DDD). Defina VITE_WHATSAPP_NUMBER. */
  whatsapp: ((env.VITE_WHATSAPP_NUMBER as string | undefined) || '').replace(/\D/g, ''),
  whatsappMessage:
    'Olá! Conheci o site da JS Clinic e gostaria de obter mais informações sobre os procedimentos e agendar uma avaliação.',

  instagram: 'jsclinic_oficial',

  /** TODO: endereço completo da clínica (rua, número, sala, bairro, CEP). */
  address: '',
  /** TODO: horários de funcionamento confirmados pela clínica. */
  hours: [] as { days: string; time: string }[],
}

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`

export function whatsappUrl(message: string = site.whatsappMessage) {
  const text = encodeURIComponent(message)
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${text}` : `https://wa.me/?text=${text}`
}

export function procedureMessage(name: string) {
  return `Olá! Conheci o site da JS Clinic e tenho interesse em ${name}. Gostaria de agendar uma avaliação.`
}

export const mapQuery = site.address ? `${site.address}, ${site.city} - ${site.state}` : `JS Clinic, ${site.city} - ${site.state}`
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`
export const mapRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`
