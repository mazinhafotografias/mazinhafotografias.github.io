// Junta os dados dos álbuns (albuns-info.js) com as fotos das pastas de src/assets/.
// Para editar títulos, textos ou capas, mexa em albuns-info.js.

import { albunsInfo } from './albuns-info.js';

// Todas as fotos de src/assets/<pasta>/ (só o endereço; o navegador baixa quando aparecem)
const todasAsFotos = import.meta.glob('@/assets/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

const ordemNatural = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

function arquivosDaPasta(pasta) {
  return Object.keys(todasAsFotos)
    .filter((caminho) => caminho.split('/').at(-2) === pasta)
    .sort(ordemNatural.compare);
}

function semExtensao(nomeArquivo = '') {
  return nomeArquivo.replace(/\.[^.]+$/, '').toLowerCase();
}

// Só os álbuns que têm pelo menos uma foto
export const albuns = albunsInfo
  .map((info) => {
    const arquivos = arquivosDaPasta(info.pasta);
    const caminhoCapa =
      (info.capa &&
        (arquivos.find((c) => c.split('/').at(-1) === info.capa) ??
          arquivos.find((c) => semExtensao(c.split('/').at(-1)) === semExtensao(info.capa)))) ||
      arquivos[0];
    return {
      ...info,
      fotos: arquivos.map((c) => todasAsFotos[c]),
      capa: caminhoCapa ? todasAsFotos[caminhoCapa] : null,
    };
  })
  .filter((album) => album.fotos.length > 0);

export function buscarAlbum(pasta) {
  return albuns.find((album) => album.pasta === pasta);
}
