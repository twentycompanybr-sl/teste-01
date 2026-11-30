# Dra. Vanessa Vanzela · site institucional

Site de página única para a Dra. Vanessa Vanzela, cirurgiã-dentista (CRO-MG 43826),
Harmonização Orofacial, Ipatinga – MG.

React 19 + TypeScript + Tailwind CSS 4 (Vite). Fontes auto-hospedadas (Bodoni Moda + Manrope).

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera /dist
npm run preview   # testa o build
```

## Onde editar

**Todo o conteúdo fica em `src/content/site.ts`**: textos, links, fotos, procedimentos,
antes e depois, depoimentos, FAQ e SEO. Os textos marcados com `✎` precisam ser
revisados ou escritos pela Dra. Vanessa. Veja `public/img/LEIA-ME.md` para as fotos.

Enquanto uma foto não é enviada, o site mostra uma moldura elegante com a indicação
da imagem esperada. Nada de formação, prêmio, resultado ou depoimento foi inventado.

## Pendências de conteúdo

- [ ] Confirmar a **autorização escrita** de cada paciente dos antes e depois e dos depoimentos.
- [ ] Confirmar a **categoria/procedimento** de cada caso de antes e depois (`results`).
- [ ] Textos da técnica **Boca da Vanzela** e do método **FaceON** (conceito, abordagem, proposta).
- [ ] Descrições detalhadas de LiftON, Peptídeos e demais procedimentos.
- [ ] Fotos da clínica, bastidores e do destaque Boca da Vanzela.
- [ ] Link do Perfil da Empresa no Google (`links.googleReviews`).
- [ ] Domínio: adicionar `canonical`, `og:url` e `og:image` em `index.html`, e um `sitemap.xml`.
- [ ] Revisar a Política de Privacidade (`src/pages/Privacy.tsx`) com assessoria jurídica.

## Publicidade odontológica (CFO)

O rodapé, a seção de resultados e as janelas de procedimento exibem nome, profissão e
CRO da responsável técnica. Os antes e depois têm aviso de autorização e de que os
resultados variam. Publique imagens clínicas somente com consentimento do paciente e
revise o conteúdo conforme as resoluções vigentes do Conselho Federal de Odontologia.

## Publicação

- **Netlify**: defina o *Base directory* como `vanessa-vanzela`. O `netlify.toml` já
  configura o build, e o formulário de contato funciona pelo Netlify Forms.
- **Vercel**: defina o *Root Directory* como `vanessa-vanzela` (`vercel.json` incluso).
  Na Vercel, o formulário precisa de outro serviço de envio; o WhatsApp funciona em qualquer caso.
