// Lista dos álbuns do site (título, texto e capa).
//
// Para adicionar fotos: coloque os arquivos em src/assets/<pasta>/.
// Elas aparecem em ordem de nome (foto1, foto2, ..., foto10...).
// Álbum com a pasta vazia (ou sem pasta) fica escondido do site automaticamente.
// "capa" é o nome do arquivo da capa dentro da pasta; sem "capa", usa a primeira foto.
//
// Este arquivo também é lido pelo scripts/gerar-paginas.mjs (páginas para o Google),
// por isso não importe imagens aqui.

export const albunsInfo = [
  {
    pasta: 'natal',
    cartao: 'Ensaio de Natal',
    titulo: 'Ensaio de Natal',
    capa: 'DSC_3784.webp',
    descricao: 'O encanto, o carinho e a magia do Natal eternizados em cenários temáticos preparados com todo capricho. Lembranças afetivas para celebrar o fim de ano com quem você ama.',
  },
  {
    pasta: 'gestante',
    cartao: 'Ensaio Gestante',
    titulo: 'Ensaio Gestante',
    descricao: 'A doce espera registrada em imagens cheias de amor e ternura. Um momento único que merece ser guardado para sempre.',
  },
  {
    pasta: 'newborn',
    cartao: 'Newborn',
    titulo: 'Ensaio Newborn',
    descricao: 'Os primeiros dias de vida são um sopro. Com todo o cuidado e carinho, registramos os detalhes mais delicados e o soninho tranquilo do seu bebê, criando memórias preciosas que o tempo não pode apagar.',
  },
  {
    pasta: 'aniversario',
    cartao: 'Aniversário',
    titulo: 'Festas e Aniversários',
    descricao: 'Sorrisos, abraços e muita alegria! Registro a energia contagiante do seu dia especial, para que a felicidade da festa possa ser revivida a qualquer momento.',
  },
  {
    pasta: 'abc',
    cartao: 'ABC',
    titulo: 'Formatura ABC',
    descricao: 'As primeiras letrinhas, a primeira grande conquista. Um registro cheio de orgulho e alegria para celebrar o início de uma jornada de aprendizado e sonhos.',
  },
  {
    pasta: 'formatura',
    cartao: 'Formatura',
    titulo: 'Ensaio de Formatura',
    descricao: 'Um capítulo encerrado e um novo começo à vista. Celebre sua conquista acadêmica com um ensaio que eternize todo o esforço, dedicação e alegria dessa grande vitória.',
  },
  {
    pasta: 'religioso',
    cartao: 'Batizado, Crisma e Comunhão',
    titulo: 'Batizado, Crisma e Primeira Comunhão',
    capa: 'foto2.webp',
    descricao: 'Momentos de fé que marcam a vida inteira, do batizado à crisma. Registro com respeito e delicadeza cada gesto da celebração, para que a emoção desse dia fique guardada para sempre na família.',
  },
  {
    pasta: 'casamento',
    cartao: 'Casamento',
    titulo: 'Casamentos',
    descricao: 'O dia em que duas histórias se tornam uma. Capturo cada detalhe, lágrima de alegria e olhar de cumplicidade para que a magia do seu grande dia dure para sempre.',
  },
  {
    pasta: 'estudio',
    cartao: 'Ensaio em Estúdio',
    titulo: 'Ensaios em Estúdio',
    descricao: 'No conforto e na luz controlada do estúdio, criamos retratos que revelam a verdadeira essência de cada pessoa e família. Imagens atemporais que atravessam gerações.',
  },
  {
    pasta: 'externo',
    cartao: 'Ensaio Externo',
    titulo: 'Ensaios Externos',
    descricao: 'A luz do sol como nosso pincel e a natureza como cenário. Ensaios ao ar livre que capturam a espontaneidade e a beleza dos momentos vividos em cenários cheios de vida.',
  },
];
