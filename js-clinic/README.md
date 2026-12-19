# JS Clinic — Dra. Josiane Sales

Site institucional da JS Clinic (Belo Horizonte – MG), feito com React, TypeScript, Tailwind CSS e Vite.

## Rodar localmente

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # build de produção (gera dist/ + páginas por procedimento + sitemap.xml)
npm run preview   # serve o build
```

## Configuração (variáveis de ambiente)

Copie `.env.example` para `.env` (ou cadastre na Vercel/Netlify):

| Variável | Exemplo | Uso |
|---|---|---|
| `VITE_WHATSAPP_NUMBER` | `5531999999999` | Número oficial: todos os botões de agendamento usam ele |
| `VITE_SITE_URL` | `https://www.jsclinic.com.br` | Domínio final (canonical, Open Graph, sitemap) |

Sem o número configurado, os botões abrem o WhatsApp com a mensagem pronta, e a pessoa escolhe o contato.

## Onde editar o conteúdo

- `src/config/site.ts`: endereço completo, horários, Instagram e mensagem padrão do WhatsApp.
- `src/data/procedures.json`: procedimentos (nome, foto, texto curto e texto da página interna). **Os textos devem ser validados pela Dra. Josiane.**
- `src/data/content.ts`:
  - `RESULTS`: galeria de antes e depois (somente fotos reais e autorizadas)
  - `TESTIMONIALS`: depoimentos reais (enquanto estiver vazio, aparece um bloco com o Instagram)
  - `DOCTOR`: biografia, formação, especializações e qualificações (só aparecem quando preenchidos)
  - `SPACES`: fotos do ambiente
- Fotos em `public/img/` (WebP; as versões `-sm` são para celular).

## Páginas

- `/`: página principal (hero, clínica, procedimentos, resultados, Dra. Josiane, espaço, depoimentos, agendamento, contato)
- `/procedimentos/<slug>`: página interna de cada procedimento, com título e descrição próprios para SEO

## Deploy

O `vercel.json` já está pronto (rewrite de SPA + cache de assets). Na Vercel, defina **Root Directory = `js-clinic`**.
