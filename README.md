# LondriNatal 2026

- Editar: `index.html`, `css/`, `js/` (dados em `js/data/`)
- Gerar para publicar: `node build.mjs`, e publicar a pasta `dist/`
- Cache: `_headers` (Cloudflare Pages / Netlify) ou `vercel.json` (Vercel). Em outro servidor, configurar o equivalente.
- Pendente: provedor de mapa com plano (hoje usa o servidor público do OpenStreetMap, em `js/components/mapa.js`)

## Para validar antes do commit

Comparado ao `index.html` único original:
- CSS e JS separados em arquivos (scripts clássicos; a ordem no `index.html` importa)
- Logos e foto referenciados em WebP, com `loading="lazy"` (os PNG/JPG originais continuam em `assets/`)
- Leaflet 1.9.4 local em `vendor/`
- Google Fonts carregando sem bloquear a página
- `HOJE` calculado no fuso America/Sao_Paulo
- Novos: `build.mjs`, `_headers`, `vercel.json`

A raiz funciona sem build; `node build.mjs` gera a versão otimizada em `dist/` (não precisa ir para o Git).
Não testado: blocos do mapa e celular físico.
