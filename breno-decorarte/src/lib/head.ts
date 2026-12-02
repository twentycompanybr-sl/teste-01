import type { PageMeta } from '../config/seo';
import { instagramUrl, site } from '../config/site';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const absoluteUrl = (path: string) => (site.url ? `${site.url}${path === '/' ? '/' : path}` : '');

/** Dados estruturados apenas com informações confirmadas (campos vazios são omitidos). */
export function structuredData() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    description: `Decoração de eventos: casamentos, cerimônias, festas de 15 anos, buquês e eventos especiais. ${site.yearsOfExperience} anos de experiência.`,
  };
  if (site.url) {
    data.url = site.url;
    data.image = `${site.url}/og-image.jpg`;
  }
  if (site.whatsapp) data.telephone = `+${site.whatsapp.replace(/\D/g, '')}`;
  if (site.email) data.email = site.email;
  if (site.address || site.city) {
    data.address = {
      '@type': 'PostalAddress',
      ...(site.address && { streetAddress: site.address }),
      ...(site.city && { addressLocality: site.city }),
      ...(site.state && { addressRegion: site.state }),
      addressCountry: 'BR',
    };
  }
  if (site.serviceArea || site.city) data.areaServed = site.serviceArea || site.city;
  if (instagramUrl) data.sameAs = [instagramUrl];
  return data;
}

/** Tags de <head> geradas no build (pré-renderização) para cada página. */
export function headTags(meta: PageMeta): string {
  const url = absoluteUrl(meta.path);
  const image = site.url ? `${site.url}${meta.image ?? '/og-image.jpg'}` : meta.image ?? '/og-image.jpg';
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (url) {
    tags.push(`<link rel="canonical" href="${esc(url)}" />`, `<meta property="og:url" content="${esc(url)}" />`);
  }
  if (meta.path === '/404') tags.push(`<meta name="robots" content="noindex" />`);
  if (meta.path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData()).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}
