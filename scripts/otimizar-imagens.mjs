// Reduz e otimiza as imagens de src/assets para um tamanho adequado à web.
//
// Roda sozinho antes de todo build (npm run build). Também dá para rodar
// manualmente com: npm run otimizar
//
// - Fotos dentro de subpastas de álbuns (src/assets/<album>/) em JPG/JPEG são
//   convertidas automaticamente para WebP (até 1920 px no lado maior).
// - Fotos já em WebP dentro do limite de tamanho não são reprocessadas
//   (não perdem qualidade a cada build).
// - Imagens soltas na raiz de src/assets/ (logos, foto da Mazinha etc.) mantêm
//   a extensão original para preservar os imports fixos do código.
// - As fotos originais em alta ficam com a Mazinha / no Amazon Photos.

import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const PASTA = path.resolve('src/assets');

// Lado maior máximo (em pixels) por tipo de arquivo
const LIMITE_PADRAO = { '.jpg': 1920, '.jpeg': 1920, '.png': 1200, '.webp': 1920 };

// Exceções: imagens que aparecem pequenas no site
const LIMITE_POR_ARQUIVO = {
  'mazinha.jpg': 900,   // foto da página "Sobre" (exibida com ~300px)
  'logo3.png': 600,     // logo do topo (exibido com até 170px)
  'artcores.png': 660,  // logo do parceiro (exibido com 220px)
};

async function* listar(pasta) {
  for (const item of await fs.readdir(pasta, { withFileTypes: true })) {
    const caminho = path.join(pasta, item.name);
    if (item.isDirectory()) yield* listar(caminho);
    else yield caminho;
  }
}

let economia = 0;
let processadas = 0;

for await (const arquivo of listar(PASTA)) {
  const ext = path.extname(arquivo).toLowerCase();
  if (!(ext in LIMITE_PADRAO)) continue;

  const relativo = path.relative(PASTA, arquivo).replaceAll('\\', '/');
  const emAlbum = relativo.includes('/');
  const converterParaWebp = emAlbum && (ext === '.jpg' || ext === '.jpeg');
  const limite = LIMITE_POR_ARQUIVO[relativo] ?? LIMITE_PADRAO[ext];

  // lê para a memória primeiro: no Windows o sharp deixa o arquivo travado
  const original = await fs.readFile(arquivo);
  const meta = await sharp(original).metadata();
  const ladoMaior = Math.max(meta.width, meta.height);

  if (!converterParaWebp && ladoMaior <= limite) continue;

  const antes = original.length;
  let img = sharp(original).rotate(); // aplica a rotação do EXIF antes de remover os metadados

  if (ladoMaior > limite) {
    img = img.resize({ width: limite, height: limite, fit: 'inside', withoutEnlargement: true });
  }

  let destino = arquivo;
  if (converterParaWebp || ext === '.webp') {
    img = img.webp({ quality: 82, effort: 5 });
    if (converterParaWebp) {
      destino = arquivo.slice(0, -ext.length) + '.webp';
    }
  } else if (ext === '.png') {
    img = img.png({ compressionLevel: 9, effort: 10 });
  } else {
    img = img.jpeg({ quality: 82, mozjpeg: true, progressive: true });
  }

  const buffer = await img.toBuffer();
  await fs.writeFile(destino, buffer);
  if (destino !== arquivo) {
    await fs.unlink(arquivo);
  }

  economia += antes - buffer.length;
  processadas++;
  const destinoRelativo = path.relative(PASTA, destino).replaceAll('\\', '/');
  console.log(
    `  ${relativo}${destino !== arquivo ? ` -> ${destinoRelativo}` : ''}: ${meta.width}x${meta.height} ${(antes / 1024).toFixed(0)}KB -> ${(buffer.length / 1024).toFixed(0)}KB`
  );
}

console.log(processadas
  ? `Imagens otimizadas: ${processadas} (economia de ${(economia / 1024 / 1024).toFixed(2)} MB)`
  : 'Imagens já estão otimizadas.');
