# Fotografias do site

Coloque aqui as fotos e informe o caminho em `src/content/site.ts` (campo `src`).

- Formato recomendado: **WebP**, até ~1600 px no maior lado, qualidade 80–85.
- Retratos: proporção 4:5. Fotos horizontais: 16:9.
- Antes e depois: duas imagens **do mesmo tamanho** (`-antes.webp` e `-depois.webp`)
  em `resultados/`, somente com **autorização escrita** do(a) paciente.

## Espaços ainda sem foto

| Onde | Campo em `site.ts` |
| --- | --- |
| Destaque Boca da Vanzela | `photos.bocaDaVanzela` |
| Detalhe sobreposto na seção Sobre (opcional) | `photos.aboutDetail` |
| Procedimentos (LiftON, Peptídeos, Faciais, Labial, Outros) | `procedures[].image` |
| Galeria: bastidores, ambiente, atendimento | `gallery` |
| Clínica: recepção, sala, detalhes | `clinic.photos` |
