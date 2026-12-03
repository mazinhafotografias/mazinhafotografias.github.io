// Lista dos álbuns do site. Para criar um álbum novo:
//   1. crie a pasta src/assets/<pasta>/ e coloque as fotos lá dentro
//   2. coloque a capa em src/assets/trabalhos/
//   3. adicione um item nesta lista
// As fotos aparecem em ordem de nome (foto1, foto2, ..., foto10...).
// Para mudar a ordem, basta renomear os arquivos.

import capaABC from '@/assets/trabalhos/capa-abc.jpg';
import capaAniversario from '@/assets/trabalhos/capa-aniversario.jpg';
import capaCasamento from '@/assets/trabalhos/capa-casamento.jpg';
import capaEstudio from '@/assets/trabalhos/capa-estudio.jpg';
import capaExterno from '@/assets/trabalhos/capa-externo.jpg';
import capaFormatura from '@/assets/trabalhos/capa-formatura.jpg';
import capaGestante from '@/assets/trabalhos/capa-gestante.jpg';
import capaNewborn from '@/assets/trabalhos/capa-newborn.jpg';

export const albuns = [
  {
    pasta: 'abc',
    cartao: 'ABC',
    titulo: 'Formatura ABC',
    capa: capaABC,
    descricao: 'As primeiras letrinhas, a primeira grande conquista. Um registro cheio de orgulho e alegria para celebrar o início de uma jornada de aprendizado e sonhos.',
  },
  {
    pasta: 'aniversario',
    cartao: 'Aniversário',
    titulo: 'Festas e Aniversários',
    capa: capaAniversario,
    descricao: 'Sorrisos, abraços e muita alegria! Registro a energia contagiante do seu dia especial, para que a felicidade da festa possa ser revivida a qualquer momento.',
  },
  {
    pasta: 'casamento',
    cartao: 'Casamento',
    titulo: 'Casamentos',
    capa: capaCasamento,
    descricao: 'O dia em que duas histórias se tornam uma. Capturo cada detalhe, lágrima de alegria e olhar de cumplicidade para que a magia do seu grande dia dure para sempre.',
  },
  {
    pasta: 'estudio',
    cartao: 'Ensaio em Estúdio',
    titulo: 'Ensaios em Estúdio',
    capa: capaEstudio,
    descricao: 'No conforto e na luz controlada do estúdio, criamos retratos que revelam a verdadeira essência de cada pessoa e família. Imagens atemporais que atravessam gerações.',
  },
  {
    pasta: 'externo',
    cartao: 'Ensaio Externo',
    titulo: 'Ensaios Externos',
    capa: capaExterno,
    descricao: 'A luz do sol como nosso pincel e a natureza como cenário. Ensaios ao ar livre que capturam a espontaneidade e a beleza dos momentos vividos em cenários cheios de vida.',
  },
  {
    pasta: 'formatura',
    cartao: 'Formatura',
    titulo: 'Ensaio de Formatura',
    capa: capaFormatura,
    descricao: 'Um capítulo encerrado e um novo começo à vista. Celebre sua conquista acadêmica com um ensaio que eternize todo o esforço, dedicação e alegria dessa grande vitória.',
  },
  {
    pasta: 'gestante',
    cartao: 'Ensaio Gestante',
    titulo: 'Ensaio Gestante',
    capa: capaGestante,
    descricao: 'A doce espera registrada em imagens cheias de amor e ternura. Um momento único que merece ser guardado para sempre.',
  },
  {
    pasta: 'newborn',
    cartao: 'Newborn',
    titulo: 'Ensaio Newborn',
    capa: capaNewborn,
    descricao: 'Os primeiros dias de vida são um sopro. Com todo o cuidado e carinho, registramos os detalhes mais delicados e o soninho tranquilo do seu bebê, criando memórias preciosas que o tempo não pode apagar.',
  },
];

// Todas as fotos de src/assets/<pasta>/ (só o endereço; o navegador baixa quando aparecem)
const todasAsFotos = import.meta.glob('@/assets/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

const ordemNatural = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

export function fotosDoAlbum(pasta) {
  return Object.keys(todasAsFotos)
    .filter((caminho) => caminho.split('/').at(-2) === pasta)
    .sort(ordemNatural.compare)
    .map((caminho) => todasAsFotos[caminho]);
}

export function buscarAlbum(pasta) {
  return albuns.find((album) => album.pasta === pasta);
}
