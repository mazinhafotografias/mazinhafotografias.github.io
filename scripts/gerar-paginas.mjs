// Roda depois do build (npm run build). Cria em dist/:
//   - um .html para cada página (ex.: dist/sobre.html), cada um com título e descrição
//     próprios, para o Google e o WhatsApp entenderem cada página;
//   - 404.html (qualquer outro endereço abre o site normalmente);
//   - sitemap.xml e robots.txt.
// Álbuns sem fotos em src/assets/<pasta>/ ficam de fora.

import fs from 'node:fs';
import path from 'node:path';
import { SITE, paginas } from '../src/data/paginas.js';
import { albunsInfo } from '../src/data/albuns-info.js';

const DIST = path.resolve('dist');
const base = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const temFotos = (pasta) => {
  const dir = path.resolve('src/assets', pasta);
  return fs.existsSync(dir) && fs.readdirSync(dir).some((f) => /\.(jpe?g|png|webp)$/i.test(f));
};
const albunsSemFotos = new Set(albunsInfo.filter((a) => !temFotos(a.pasta)).map((a) => `/trabalhos/${a.pasta}`));

const escapar = (t) => t.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function htmlDaPagina(caminho, { titulo, descricao }) {
  const url = SITE + (caminho === '/' ? '/' : caminho);
  const trocas = [
    [/<title>[^<]*<\/title>/, `<title>${escapar(titulo)}</title>`],
    [/(<meta name="description" content=")[^"]*/, `$1${escapar(descricao)}`],
    [/(<link rel="canonical" href=")[^"]*/, `$1${url}`],
    [/(<meta property="og:title" content=")[^"]*/, `$1${escapar(titulo)}`],
    [/(<meta property="og:description" content=")[^"]*/, `$1${escapar(descricao)}`],
    [/(<meta property="og:url" content=")[^"]*/, `$1${url}`],
  ];
  let html = base;
  for (const [de, para] of trocas) {
    if (!de.test(html)) throw new Error(`gerar-paginas: não achei ${de} no index.html`);
    html = html.replace(de, para);
  }
  return html;
}

const urls = [];
for (const [caminho, pagina] of Object.entries(paginas)) {
  if (albunsSemFotos.has(caminho)) continue;
  urls.push(SITE + (caminho === '/' ? '/' : caminho));
  if (caminho === '/') continue; // o index.html já é a página inicial
  const html = htmlDaPagina(caminho, pagina);
  // /sobre -> sobre.html e sobre/index.html (o GitHub Pages aceita os dois jeitos)
  for (const arquivo of [`${caminho}.html`, `${caminho}/index.html`]) {
    const destino = path.join(DIST, arquivo);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, html);
  }
}

// Qualquer outro endereço: abre o site (que leva ao início), sem ser indexado
fs.writeFileSync(
  path.join(DIST, '404.html'),
  base.replace('<meta name="viewport"', '<meta name="robots" content="noindex" />\n    <meta name="viewport"'),
);

const hoje = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc><lastmod>${hoje}</lastmod></url>`).join('\n') +
    `\n</urlset>\n`,
);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Páginas geradas: ${urls.length} (+ 404.html, sitemap.xml, robots.txt)`);
