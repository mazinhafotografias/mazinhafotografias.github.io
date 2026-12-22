<template>
  <div class="home">
    <section class="hero">
      <div class="hero-texto">
        <p class="hero-local">Fotógrafa em Quixadá-CE</p>
        <h1>Eternizando histórias há mais de 25 anos</h1>
        <p class="hero-descricao">
          Olá! Sou a Mazinha, fotógrafa apaixonada por registrar gestantes, bebês, aniversários,
          formaturas, casamentos e todos os momentos que merecem ser lembrados, sempre com muito carinho e capricho.
        </p>
        <div class="hero-botoes">
          <a :href="whatsapp" target="_blank" rel="noopener" class="botao botao-whatsapp">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.43 9.43 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43M20.07 3.98A11.27 11.27 0 0 0 12.05.66C5.8.66.72 5.74.72 11.99c0 2 .52 3.95 1.52 5.66L.62 23.5l5.99-1.57a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.31-8.01"/></svg>
            Agendar pelo WhatsApp
          </a>
          <a href="https://mazinhafotografias.com.br/links/" class="botao botao-secundario">Ver trabalhos</a>
        </div>
      </div>

      <div class="hero-fotos" v-if="fotosDestaque.length">
        <router-link
          v-for="(album, i) in fotosDestaque"
          :key="album.pasta"
          :to="'/trabalhos/' + album.pasta"
          class="hero-foto"
          :class="'hero-foto-' + (i + 1)"
        >
          <img :src="album.capa" :alt="album.titulo" :fetchpriority="i === 0 ? 'high' : 'auto'" />
        </router-link>
      </div>
    </section>

    <section class="servicos">
      <h2>Ensaios e eventos</h2>
      <ul class="servicos-lista">
        <li v-for="servico in servicos" :key="servico.pasta">
          <router-link v-if="servico.temAlbum" :to="'/trabalhos/' + servico.pasta" class="servico servico-link">
            {{ servico.cartao }}
          </router-link>
          <span v-else class="servico">{{ servico.cartao }}</span>
        </li>
      </ul>
      <p class="servicos-nota">
        Agendamentos são feitos exclusivamente pelo
        <a :href="whatsapp" target="_blank" rel="noopener">WhatsApp</a>.
      </p>
    </section>

    <section
      class="depoimentos"
      v-if="depoimentos.length"
      @mouseenter="pausarCarrossel"
      @mouseleave="retomarCarrossel"
    >
      <h2>Depoimentos de quem já fotografou comigo</h2>
      <div
        class="depoimentos-janela"
        @touchstart.passive="inicioToqueDepoimento"
        @touchend.passive="fimToqueDepoimento"
      >
        <div
          class="depoimentos-trilha"
          :style="{ transform: `translateX(-${depoimentoAtivo * 100}%)` }"
        >
          <div
            v-for="(item, i) in depoimentos"
            :key="item.autor + i"
            class="depoimento-slide"
          >
            <article class="depoimento-card">
              <span class="depoimento-aspas" aria-hidden="true">“</span>
              <p class="depoimento-texto">
                {{ item.completo && expandidos[i] ? item.completo : item.texto }}
              </p>
              <button
                v-if="item.completo"
                type="button"
                class="depoimento-toggle"
                @click="alternarDepoimento(i)"
              >
                {{ expandidos[i] ? 'Mostrar menos' : 'Ler depoimento completo' }}
              </button>
              <footer class="depoimento-autor">
                <strong>{{ item.autor }}</strong>
                <span v-if="item.contexto">{{ item.contexto }}</span>
              </footer>
            </article>
          </div>
        </div>
      </div>

      <div class="depoimentos-controles" v-if="depoimentos.length > 1">
        <button
          type="button"
          class="depoimento-seta"
          aria-label="Depoimento anterior"
          @click="rolarDepoimentos(-1)"
        >‹</button>
        <div class="depoimentos-pontos" role="tablist" aria-label="Escolher depoimento">
          <button
            v-for="(item, i) in depoimentos"
            :key="'ponto-' + i"
            type="button"
            class="depoimento-ponto"
            :class="{ ativo: depoimentoAtivo === i }"
            :aria-label="`Ver depoimento de ${item.autor}`"
            :aria-selected="depoimentoAtivo === i"
            @click="irParaDepoimento(i)"
          ></button>
        </div>
        <button
          type="button"
          class="depoimento-seta"
          aria-label="Próximo depoimento"
          @click="rolarDepoimentos(1)"
        >›</button>
      </div>
    </section>

    <section class="instagram">
      <h2>Acompanhe no Instagram</h2>
      <div class="embedsocial-hashtag" data-ref="d2af451107cacea9281ee290e31d7c4679da5b2a"></div>
    </section>
  </div>
</template>

<script>
import { albuns } from '@/data/albuns.js';
import { albunsInfo } from '@/data/albuns-info.js';
import { linkWhatsapp } from '@/data/contato.js';
import { depoimentos } from '@/data/depoimentos.js';

export default {
  name: 'Home',
  data() {
    const comFotos = new Set(albuns.map((a) => a.pasta));
    return {
      whatsapp: linkWhatsapp(),
      fotosDestaque: albuns.slice(0, 3),
      servicos: albunsInfo.map((info) => ({ ...info, temAlbum: comFotos.has(info.pasta) })),
      depoimentos,
      expandidos: {},
      depoimentoAtivo: 0,
      carrosselPausado: false,
      toqueDepoimentoX: null,
      intervaloDepoimentos: null,
    };
  },
  computed: {
    algumDepoimentoExpandido() {
      return Object.values(this.expandidos).some(Boolean);
    },
  },
  methods: {
    alternarDepoimento(indice) {
      this.expandidos[indice] = !this.expandidos[indice];
      if (this.algumDepoimentoExpandido) {
        this.pararAutoplay();
      } else {
        this.iniciarAutoplay();
      }
    },
    irParaDepoimento(indice, reiniciar = true) {
      this.depoimentoAtivo = indice;
      this.expandidos = {};
      if (reiniciar) this.iniciarAutoplay();
    },
    rolarDepoimentos(direcao, reiniciar = true) {
      const total = this.depoimentos.length;
      if (total <= 1) return;
      const proximo = (this.depoimentoAtivo + direcao + total) % total;
      this.irParaDepoimento(proximo, reiniciar);
    },
    iniciarAutoplay() {
      this.pararAutoplay();
      if (this.depoimentos.length <= 1 || this.carrosselPausado || this.algumDepoimentoExpandido) return;
      this.intervaloDepoimentos = setInterval(() => {
        this.rolarDepoimentos(1, false);
      }, 6500);
    },
    pararAutoplay() {
      if (this.intervaloDepoimentos) {
        clearInterval(this.intervaloDepoimentos);
        this.intervaloDepoimentos = null;
      }
    },
    pausarCarrossel() {
      this.carrosselPausado = true;
      this.pararAutoplay();
    },
    retomarCarrossel() {
      this.carrosselPausado = false;
      this.iniciarAutoplay();
    },
    inicioToqueDepoimento(evento) {
      this.toqueDepoimentoX = evento.changedTouches[0].clientX;
      this.pararAutoplay();
    },
    fimToqueDepoimento(evento) {
      if (this.toqueDepoimentoX !== null) {
        const distancia = evento.changedTouches[0].clientX - this.toqueDepoimentoX;
        this.toqueDepoimentoX = null;
        if (Math.abs(distancia) >= 45) {
          this.rolarDepoimentos(distancia < 0 ? 1 : -1, true);
          return;
        }
      }
      this.iniciarAutoplay();
    },
  },
  mounted() {
    if (!document.getElementById('EmbedSocialHashtagScript')) {
      const js = document.createElement('script');
      js.id = 'EmbedSocialHashtagScript';
      js.src = 'https://embedsocial.com/cdn/ht.js';
      document.head.appendChild(js);
    }
    this.iniciarAutoplay();
  },
  beforeUnmount() {
    this.pararAutoplay();
  },
};
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 120px auto 0;
  padding: 2rem 1.5rem;
  box-sizing: border-box;
}

/* ===== Topo (hero) ===== */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  text-align: left;
}

.hero-local {
  margin: 0;
  color: #a05a5a;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.9rem;
}

.hero h1 {
  margin: 0.6rem 0 1rem;
  font-size: 2.6rem;
  line-height: 1.15;
  color: #3d2c2c;
}

.hero-descricao {
  margin: 0 0 2rem;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #4d3d3d;
}

.hero-botoes {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.botao {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.9rem 1.6rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.botao:hover {
  transform: translateY(-3px);
}

.botao-whatsapp {
  background: #25d366;
  color: #fff;
  box-shadow: 0 6px 18px rgba(37, 211, 102, 0.35);
}

.botao-whatsapp:hover {
  background: #1ebe5a;
  color: #fff;
  box-shadow: 0 10px 24px rgba(37, 211, 102, 0.45);
}

.botao-secundario {
  background: #f3e6e6;
  color: #a05a5a;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.08);
}

.botao-secundario:hover {
  background: #c77b7b;
  color: #fff;
}

.hero-fotos {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 0.8rem;
  height: 440px;
}

.hero-foto {
  display: block;
  overflow: hidden;
  border-radius: 14px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
}

.hero-foto-1 {
  grid-row: 1 / 3;
}

/* com só 1 ou 2 álbuns, as fotos ocupam o espaço todo */
.hero-foto-1:only-child,
.hero-foto-2:last-child {
  grid-row: 1 / 3;
}
.hero-foto-1:only-child {
  grid-column: 1 / 3;
}

.hero-foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.hero-foto:hover img {
  transform: scale(1.04);
}

/* ===== Serviços ===== */
.servicos,
.depoimentos,
.instagram {
  margin-top: 3.5rem;
}

.servicos h2,
.depoimentos h2,
.instagram h2 {
  font-size: 1.8rem;
  color: #3d2c2c;
  margin: 0 0 1.5rem;
}

.servicos-lista {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8rem;
}

.servico {
  display: inline-block;
  padding: 0.6rem 1.2rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.7);
  color: #3d2c2c;
  font-weight: 600;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
}

.servico-link {
  text-decoration: none;
  transition: background-color 0.2s, color 0.2s;
}

.servico-link:hover {
  background: #c77b7b;
  color: #fff;
}

.servicos-nota {
  margin-top: 1.5rem;
  color: #666;
  font-style: italic;
}

.servicos-nota a {
  color: #1a8f4a;
  font-weight: 600;
}

/* ===== Depoimentos ===== */
.depoimentos-janela {
  max-width: 740px;
  margin: 0 auto;
  overflow: hidden;
}

.depoimentos-trilha {
  display: flex;
  align-items: flex-start;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.depoimento-slide {
  flex: 0 0 100%;
  width: 100%;
  box-sizing: border-box;
  padding: 0.4rem 0.4rem 1rem;
}

.depoimento-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  background: rgba(255, 255, 255, 0.75);
  border-radius: 20px;
  padding: 2rem 2.2rem 1.7rem;
  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-sizing: border-box;
}

.depoimentos-controles {
  margin-top: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.depoimento-seta {
  width: 38px;
  height: 38px;
  padding: 0;
  border: 1px solid rgba(199, 123, 123, 0.25);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.78);
  color: #a05a5a;
  font-size: 1.5rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: background-color 0.2s, color 0.2s, transform 0.2s;
}

.depoimento-seta:hover {
  background: #c77b7b;
  color: #fff;
  border-color: #c77b7b;
  transform: translateY(-1px);
}

.depoimentos-pontos {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.depoimento-ponto {
  width: 10px;
  height: 10px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: rgba(160, 90, 90, 0.3);
  cursor: pointer;
  transition: width 0.25s ease, background-color 0.25s ease;
}

.depoimento-ponto:hover {
  background: rgba(199, 123, 123, 0.65);
  border-color: transparent;
}

.depoimento-ponto.ativo {
  width: 26px;
  background: #c77b7b;
}

.depoimento-aspas {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 3.2rem;
  line-height: 0.7;
  color: #c77b7b;
  margin-bottom: 0.6rem;
  user-select: none;
}

.depoimento-texto {
  margin: 0 0 1rem;
  font-size: 0.98rem;
  line-height: 1.65;
  color: #4d3d3d;
  white-space: pre-line;
}

.depoimento-toggle {
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  margin: 0 0 1rem;
  font-size: 0.88rem;
  font-weight: 700;
  color: #a05a5a;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.depoimento-toggle:hover {
  color: #c77b7b;
  border-color: transparent;
}

.depoimento-autor {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #f0dede;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.depoimento-autor strong {
  font-size: 1rem;
  color: #3d2c2c;
}

.depoimento-autor span {
  font-size: 0.84rem;
  color: #7a5c5c;
}

/* ===== Instagram ===== */
.embedsocial-hashtag {
  width: 100%;
  box-sizing: border-box;
}

/* ===== Tablet e celular ===== */
@media (max-width: 900px) {
  .home {
    margin-top: 70px;
    padding: 1.2rem;
  }
  .hero {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 1.5rem;
    text-align: center;
  }
  .hero-botoes {
    justify-content: center;
  }
  .hero-fotos {
    height: 320px;
  }
}

@media (max-width: 600px) {
  .hero {
    padding: 1.6rem 1.1rem;
  }
  .hero h1 {
    font-size: 1.9rem;
  }
  .hero-descricao {
    font-size: 1rem;
  }
  .botao {
    width: 100%;
    justify-content: center;
    box-sizing: border-box;
  }
  .hero-fotos {
    height: 260px;
  }
  .servicos h2,
  .depoimentos h2,
  .instagram h2 {
    font-size: 1.5rem;
  }
  .depoimento-card {
    padding: 1.5rem 1.25rem 1.3rem;
  }
}
</style>
