# Buffet São Paulo UK — site institucional

React + TypeScript + Tailwind CSS (Vite), com pré-renderização estática de cada página para SEO.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera /dist com HTML pronto de cada página
npm run preview  # testa o build (use URLs com barra final: /sobre/)
```

Deploy: Vercel (`vercel.json`) ou Netlify (`netlify.toml`), com o diretório base `breno-decorarte`.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| WhatsApp, Instagram, e-mail, cidade/região, endereço, mapa, domínio | `src/config/site.ts` |
| Títulos e descrições de SEO de cada página | `src/config/seo.ts` |
| Fotografias (cadastro) | `src/data/images.ts` + arquivos em `public/images/` |
| Galeria do portfólio | `src/data/portfolio.ts` |
| Serviços (adicionar, remover, reordenar) | `src/data/services.ts` |
| Depoimentos (somente reais) | `src/data/testimonials.ts` |
| Categorias de evento (filtros e formulário) | `src/data/categories.ts` |
| Logotipo | `public/logo-decorarte-light.png` / `-dark.png` / `logo-selo.png` |

### Antes de publicar oficialmente

1. Preencha `whatsapp` (ex.: `55` + DDD + número) e `instagram` em `site.ts`.
2. Preencha `city`, `state` e `serviceArea` para o SEO local, e `url` quando o domínio existir (ativa canonical e sitemap).
3. Troque as fotos ilustrativas pelas fotos reais e marque `illustrative: false`.
4. Mude `demo` para `false` (remove os avisos de demonstração).

### Fotos novas

Cada foto precisa de duas larguras em WebP, com o mesmo nome base:
`public/images/nome-da-foto-800.webp` e `public/images/nome-da-foto-1600.webp`.
Exemplo com ImageMagick:

```bash
for w in 800 1600; do convert foto.jpg -resize ${w}x -strip -quality 72 public/images/nome-da-foto-$w.webp; done
```

## Formulário de orçamento

O formulário valida os campos, monta uma mensagem organizada e abre o WhatsApp comercial com ela preenchida.
Nenhum dado é armazenado no site. Sem número configurado, o WhatsApp abre para o visitante escolher o contato.

As fotografias atuais são de banco de imagens (Unsplash), usadas somente para a demonstração.
