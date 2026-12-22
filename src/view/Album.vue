<template>
  <div class="album-pagina" v-if="album">
    <header class="album-header">
      <h1>{{ album.titulo }}</h1>
      <p>{{ album.descricao }}</p>
      <a href="https://mazinhafotografias.com.br/links/" class="voltar-link">Eventos</a>
    </header>

    <main class="fotos-grid">
      <button
        v-for="(foto, index) in fotos"
        :key="foto"
        type="button"
        class="foto-item"
        :aria-label="`Ampliar foto ${index + 1} de ${fotos.length}`"
        @click="abrir(index)"
      >
        <img :src="foto" :alt="`${album.titulo} - foto ${index + 1}`" loading="lazy" decoding="async" />
      </button>
    </main>

    <section class="album-cta">
      <h2>Gostou desse trabalho?</h2>
      <p>
        Fale comigo pelo WhatsApp para tirar dúvidas, conhecer os pacotes e agendar o seu momento.
      </p>
      <div class="album-cta-botoes">
        <a :href="whatsappAlbum" target="_blank" rel="noopener" class="cta-botao cta-whatsapp">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.43 9.43 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43M20.07 3.98A11.27 11.27 0 0 0 12.05.66C5.8.66.72 5.74.72 11.99c0 2 .52 3.95 1.52 5.66L.62 23.5l5.99-1.57a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.31-8.01"/></svg>
          Agendar pelo WhatsApp
        </a>
        <a href="https://mazinhafotografias.com.br/links/" class="cta-botao cta-secundario">Ver fotos de eventos</a>
      </div>
    </section>

    <Teleport to="body">
      <transition name="lightbox">
        <div
          v-if="aberta !== null"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="`${album.titulo} - foto ${aberta + 1} de ${fotos.length}`"
          @click.self="fechar"
          @touchstart.passive="inicioToque"
          @touchend.passive="fimToque"
        >
          <button type="button" class="lb-botao lb-fechar" aria-label="Fechar" @click="fechar">✕</button>
          <button v-if="fotos.length > 1" type="button" class="lb-botao lb-anterior" aria-label="Foto anterior" @click="anterior">‹</button>
          <img :src="fotos[aberta]" :alt="`${album.titulo} - foto ${aberta + 1}`" class="lb-imagem" @click.self="fechar" />
          <button v-if="fotos.length > 1" type="button" class="lb-botao lb-proxima" aria-label="Próxima foto" @click="proxima">›</button>
          <span class="lb-contador">{{ aberta + 1 }} / {{ fotos.length }}</span>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script>
import { buscarAlbum } from '@/data/albuns.js';
import { linkWhatsapp } from '@/data/contato.js';

export default {
  name: 'Album',
  props: {
    pasta: { type: String, required: true },
  },
  data() {
    return { aberta: null, toqueX: null };
  },
  computed: {
    album() {
      return buscarAlbum(this.pasta);
    },
    fotos() {
      return this.album ? this.album.fotos : [];
    },
    whatsappAlbum() {
      if (!this.album) return linkWhatsapp();
      return linkWhatsapp(
        `Olá, Mazinha! Vi o álbum de ${this.album.titulo} no site e gostaria de informações para agendar.`
      );
    },
  },
  watch: {
    aberta(indice) {
      document.body.style.overflow = indice === null ? '' : 'hidden';
      if (indice !== null) this.preCarregarVizinhas(indice);
    },
    pasta() {
      this.aberta = null;
    },
  },
  methods: {
    abrir(indice) {
      this.aberta = indice;
    },
    fechar() {
      this.aberta = null;
    },
    proxima() {
      this.aberta = (this.aberta + 1) % this.fotos.length;
    },
    anterior() {
      this.aberta = (this.aberta - 1 + this.fotos.length) % this.fotos.length;
    },
    preCarregarVizinhas(indice) {
      const total = this.fotos.length;
      for (const i of [indice + 1, indice - 1]) {
        new Image().src = this.fotos[(i + total) % total];
      }
    },
    teclado(evento) {
      if (this.aberta === null) return;
      if (evento.key === 'Escape') this.fechar();
      else if (evento.key === 'ArrowRight') this.proxima();
      else if (evento.key === 'ArrowLeft') this.anterior();
    },
    inicioToque(evento) {
      this.toqueX = evento.changedTouches[0].clientX;
    },
    fimToque(evento) {
      if (this.toqueX === null) return;
      const distancia = evento.changedTouches[0].clientX - this.toqueX;
      this.toqueX = null;
      if (Math.abs(distancia) < 50) return;
      distancia < 0 ? this.proxima() : this.anterior();
    },
  },
  mounted() {
    window.addEventListener('keydown', this.teclado);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.teclado);
    document.body.style.overflow = '';
  },
};
</script>

<style scoped>
.album-pagina {
  max-width: 1200px;
  margin: 120px auto 0;
  padding: 2rem 1.5rem;
  animation: fadeIn 0.5s ease-in-out;
}

.album-header {
  text-align: center;
  margin-bottom: 3rem;
}

.album-header h1 {
  font-size: 2.2rem;
  font-weight: 700;
  color: #3d2c2c;
}

.album-header p {
  font-size: 1.1rem;
  color: #666;
  margin-top: 0.5rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.voltar-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  background-color: #f3e6e6;
  color: #a05a5a;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
  margin-top: 1rem;
  box-shadow: 0 9px 9px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease-out, background-color 0.2s ease-out, box-shadow 0.2s ease-out;
}

.voltar-link:hover {
  background-color: #c77b7b;
  color: #fff;
  transform: translateY(-5px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  text-decoration: none;
}

/* Galeria estilo "Masonry" */
.fotos-grid {
  column-count: 3;
  column-gap: 1rem;
}

.foto-item {
  margin: 0 0 1rem;
  display: inline-block;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: none;
  cursor: zoom-in;
}

.foto-item:hover {
  border-color: transparent;
}

.foto-item img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.foto-item:hover img {
  transform: scale(1.02);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.18);
}

/* ===== Chamada para agendamento (CTA) ===== */
.album-cta {
  margin-top: 3.5rem;
  padding: 2.5rem 2rem;
  background: rgba(255, 255, 255, 0.65);
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.album-cta h2 {
  margin: 0 0 0.6rem;
  font-size: 1.7rem;
  color: #3d2c2c;
}

.album-cta p {
  margin: 0 auto 1.6rem;
  max-width: 540px;
  font-size: 1.05rem;
  line-height: 1.5;
  color: #4d3d3d;
}

.album-cta-botoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.cta-botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.9rem 1.6rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.cta-botao:hover {
  transform: translateY(-3px);
}

.cta-whatsapp {
  background: #25d366;
  color: #fff;
  box-shadow: 0 6px 18px rgba(37, 211, 102, 0.35);
}

.cta-whatsapp:hover {
  background: #1ebe5a;
  color: #fff;
  box-shadow: 0 10px 24px rgba(37, 211, 102, 0.45);
}

.cta-secundario {
  background: #f3e6e6;
  color: #a05a5a;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.08);
}

.cta-secundario:hover {
  background: #c77b7b;
  color: #fff;
}

@media (max-width: 600px) {
  .album-cta {
    margin-top: 2.5rem;
    padding: 1.8rem 1.2rem;
  }
  .album-cta h2 {
    font-size: 1.4rem;
  }
  .cta-botao {
    width: 100%;
    box-sizing: border-box;
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 900px) {
  .fotos-grid {
    column-count: 2;
  }
}

@media (max-width: 600px) {
  .album-header {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .album-header h1 {
    order: 1;
    margin-bottom: 0.5rem;
  }
  .voltar-link {
    order: 2;
    margin-top: 0.5rem;
  }
  .album-header p {
    order: 3;
    margin-top: 1.5rem;
  }
}

/* ===== Foto ampliada (lightbox) ===== */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 5000;
  background: rgba(20, 14, 14, 0.94);
  display: flex;
  align-items: center;
  justify-content: center;
}

.lb-imagem {
  max-width: 92vw;
  max-height: 88vh;
  object-fit: contain;
  border-radius: 4px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  user-select: none;
}

.lb-botao {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
  transition: background 0.2s;
}

.lb-botao:hover {
  background: #c77b7b;
  border-color: transparent;
}

.lb-fechar {
  top: 1rem;
  right: 1rem;
  font-size: 1.3rem;
}

.lb-anterior {
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
}

.lb-proxima {
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
}

.lb-contador {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  letter-spacing: 0.05em;
}

@media (max-width: 600px) {
  .lb-imagem {
    max-width: 100vw;
    max-height: 80vh;
    border-radius: 0;
  }
  .lb-anterior,
  .lb-proxima {
    top: auto;
    bottom: 0.6rem;
    transform: none;
  }
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.25s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
</style>
