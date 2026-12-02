import { useEffect } from 'react';
import type { PageMeta } from '../config/seo';
import { absoluteUrl } from '../lib/head';

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Atualiza título e metadados durante a navegação no navegador (o HTML inicial já vem pré-renderizado). */
export function Seo({ meta }: { meta: PageMeta }) {
  useEffect(() => {
    document.title = meta.title;
    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    const url = absoluteUrl(meta.path);
    if (url) {
      document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', url);
      setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    }
  }, [meta]);
  return null;
}
