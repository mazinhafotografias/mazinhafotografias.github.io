<template>
  <footer class="rodape">
    <div class="rodape-conteudo">
      <div class="rodape-bloco">
        <strong class="rodape-nome">{{ contato.nome }}</strong>
        <span>Fotógrafa em Quixadá-CE há mais de 25 anos</span>
      </div>

      <div class="rodape-bloco">
        <a :href="whatsapp" target="_blank" rel="noopener">WhatsApp: {{ contato.telefoneExibicao }}</a>
        <a :href="'mailto:' + contato.email">{{ contato.email }}</a>
        <a :href="contato.mapa" target="_blank" rel="noopener">{{ contato.endereco }}</a>
      </div>

      <div class="rodape-bloco rodape-redes">
        <a :href="contato.instagram" target="_blank" rel="noopener">Instagram</a>
        <a :href="contato.facebook" target="_blank" rel="noopener">Facebook</a>
      </div>
    </div>
    <p class="rodape-copy">© {{ ano }} {{ contato.nome }}. Todas as fotos são protegidas por direitos autorais.</p>
  </footer>
</template>

<script>
import { contato, linkWhatsapp } from '@/data/contato.js';

export default {
  name: 'Rodape',
  data() {
    return { contato, whatsapp: linkWhatsapp(), ano: new Date().getFullYear() };
  },
};
</script>

<style scoped>
.rodape {
  margin-top: 4rem;
  padding: 2rem 1.5rem 1rem;
  background: rgba(255, 255, 255, 0.55);
  border-top: 1.5px solid #f3e6e6;
  border-radius: 20px 20px 0 0;
  color: #4d3d3d;
  font-size: 0.95rem;
}

.rodape-conteudo {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem;
  text-align: left;
}

.rodape-bloco {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.rodape-nome {
  font-size: 1.15rem;
  color: #3d2c2c;
}

.rodape a {
  color: #4d3d3d;
  text-decoration: none;
  font-weight: 500;
}

.rodape a:hover {
  color: #c77b7b;
  text-decoration: underline;
}

.rodape-copy {
  margin: 1.5rem 0 0;
  font-size: 0.8rem;
  color: #7a6a6a;
  text-align: center;
}

@media (max-width: 700px) {
  .rodape-conteudo {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .rodape-redes {
    flex-direction: row;
    gap: 1.5rem;
  }
}
</style>
