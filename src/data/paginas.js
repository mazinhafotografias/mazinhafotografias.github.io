// Título e descrição de cada página (o que aparece na aba, no Google e na prévia do WhatsApp).
// Usado pelo site (src/main.js) e pelo scripts/gerar-paginas.mjs no build.

import { albunsInfo } from './albuns-info.js';

export const SITE = 'https://mazinhafotografias.com.br';
const MARCA = 'Mazinha Fotografias';

export const paginas = {
  '/': {
    titulo: `${MARCA} | Fotógrafa em Quixadá-CE`,
    descricao: 'Mazinha Fotografias: mais de 25 anos eternizando histórias em Quixadá-CE. Gestante, newborn, aniversários, ABC, formaturas, casamentos, batizados, crisma e ensaios. Agende pelo WhatsApp.',
  },
  '/trabalhos': {
    titulo: `Trabalhos | ${MARCA} - Quixadá-CE`,
    descricao: 'Confira uma amostra das mais de 10.000 histórias eternizadas pela fotógrafa Mazinha em Quixadá-CE: aniversários, ABC, batizado, crisma, ensaios em estúdio e muito mais.',
  },
  '/sobre': {
    titulo: `Sobre mim | ${MARCA}`,
    descricao: 'Conheça a Mazinha: fotógrafa em Quixadá-CE desde antes dos anos 2000, formada na Art Cores Digital, com muito carinho e capricho em cada ensaio.',
  },
  '/contato': {
    titulo: `Contato e agendamento | ${MARCA}`,
    descricao: 'Agende seu ensaio com a Mazinha pelo WhatsApp (88) 9 9956-3800. Rua Francisco Enéas de Lima, 1725, Centro, Quixadá-CE.',
  },
};

for (const album of albunsInfo) {
  paginas[`/trabalhos/${album.pasta}`] = {
    titulo: `${album.titulo} em Quixadá-CE | ${MARCA}`,
    descricao: album.descricao,
  };
}

export function paginaDe(caminho) {
  const limpo = caminho.length > 1 ? caminho.replace(/\/+$/, '') : caminho;
  return paginas[limpo] ?? paginas['/'];
}
