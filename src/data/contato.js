// Dados de contato usados no site todo. Mude aqui e vale para todas as páginas.

export const contato = {
  nome: 'Mazinha Fotografias',
  whatsappNumero: '5588999563800',
  telefoneExibicao: '(88) 9 9956-3800',
  email: 'mazinhaartcores@gmail.com',
  instagram: 'https://instagram.com/mazinhafotografias',
  facebook: 'https://www.facebook.com/mazinha.nogueira',
  endereco: 'Rua Francisco Enéas de Lima, 1725 - Centro, Quixadá-CE, 63900-061',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Francisco+Eneas+de+Lima,+1725,+Centro,+Quixad%C3%A1+CE',
};

const MENSAGEM_PADRAO = 'Olá, Mazinha! Vi seu site e gostaria de informações para agendar um ensaio.';

// Link do WhatsApp com a mensagem já escrita
export function linkWhatsapp(mensagem = MENSAGEM_PADRAO) {
  return `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}
