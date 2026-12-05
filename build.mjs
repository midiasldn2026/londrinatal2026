// Gera a pasta dist/ para publicar: junta CSS e JS em um arquivo cada, com hash no nome (cache longo)
// Uso: node build.mjs
import fs from 'node:fs';
import { createHash } from 'node:crypto';

let html = fs.readFileSync('index.html', 'utf8');
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist/build', { recursive: true });

function juntar(regex, ext, tag) {
  const arquivos = [...html.matchAll(regex)];
  const conteudo = arquivos.map((m) => fs.readFileSync(m[1], 'utf8')).join('\n');
  const nome = `build/app.${createHash('sha256').update(conteudo).digest('hex').slice(0, 10)}.${ext}`;
  fs.writeFileSync(`dist/${nome}`, conteudo);
  arquivos.forEach((m, i) => { html = html.replace(m[0], () => (i === 0 ? tag(nome) : '')); });
}

juntar(/<link rel="stylesheet" href="(css\/[^"?]+)(?:\?v=[^"]*)?">/g, 'css', (n) => `<link rel="stylesheet" href="${n}">`);
juntar(/<script src="(js\/[^"?]+)(?:\?v=[^"]*)?"><\/script>/g, 'js', (n) => `<script src="${n}"></script>`);
fs.writeFileSync('dist/index.html', html);
for (const pasta of ['assets', 'vendor']) fs.cpSync(pasta, `dist/${pasta}`, { recursive: true });
for (const arquivo of ['_headers', 'vercel.json']) fs.copyFileSync(arquivo, `dist/${arquivo}`);
console.log('dist/ pronta para publicar');
