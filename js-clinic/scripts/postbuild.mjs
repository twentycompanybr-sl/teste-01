// Gera HTML por rota (meta tags próprias para SEO/Open Graph) e o sitemap.xml
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const SITE = (process.env.VITE_SITE_URL || 'https://www.jsclinic.com.br').replace(/\/$/, '')
const procedures = JSON.parse(readFileSync(join(root, 'src/data/procedures.json'), 'utf8'))
let base = readFileSync(join(dist, 'index.html'), 'utf8').replaceAll('https://www.jsclinic.com.br', SITE)
writeFileSync(join(dist, 'index.html'), base)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
function page({ path, title, description, image }) {
  const url = SITE + path
  let html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
  if (image) html = html.replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE}/img/${image}.webp`)
  const out = join(dist, path, 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

for (const p of procedures) {
  page({
    path: `/procedimentos/${p.slug}/`,
    title: `${p.seoTitle} | JS Clinic · Dra. Josiane Sales`,
    description: `${p.name} na JS Clinic, em Belo Horizonte. ${p.short} Agende sua avaliação com a Dra. Josiane Sales.`,
  })
}

const urls = ['/', ...procedures.map((p) => `/procedimentos/${p.slug}`)]
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc><changefreq>monthly</changefreq><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
)
console.log(`postbuild: ${procedures.length} páginas de procedimentos + sitemap.xml`)
