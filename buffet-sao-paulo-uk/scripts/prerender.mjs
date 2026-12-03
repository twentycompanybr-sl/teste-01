// Gera um HTML estático por página (SEO: título, descrição e conteúdo já no HTML).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssr = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');

for (const meta of ssr.prerenderRoutes) {
  const html = template
    .replace('<!--head-->', ssr.headTags(meta))
    .replace('<!--app-->', ssr.render(meta.path));
  const out =
    meta.path === '/' ? resolve(dist, 'index.html')
    : meta.path === '/404' ? resolve(dist, '404.html')
    : resolve(dist, `.${meta.path}`, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log('  ✓', meta.path, '→', out.replace(dist, 'dist'));
}

const { site } = ssr;
const indexable = ssr.prerenderRoutes.filter((r) => r.path !== '/404');
let robots = 'User-agent: *\nAllow: /\n';
if (site.url) {
  const urls = indexable.map((r) => `  <url><loc>${site.url}${r.path === '/' ? '/' : r.path}</loc></url>`).join('\n');
  writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots += `\nSitemap: ${site.url}/sitemap.xml\n`;
}
writeFileSync(resolve(dist, 'robots.txt'), robots);
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log('Pré-renderização concluída.');
