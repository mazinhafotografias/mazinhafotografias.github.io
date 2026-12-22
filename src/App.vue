<template>
  <div id="app">
    <header class="topo-fixo novo-topo">
      <div class="container-nav">      
        <nav class="nav-bar" :class="{ 'nav-mobile': navMobileAberto }">          
          <div class="nav-group nav-esq">
            <router-link to="/" class="nav-link nav-link--inicio" @click.native="fecharNavMobile">Início</router-link>
            <a href="https://mazinhafotografias.com.br/links/" class="nav-link" @click="fecharNavMobile">Trabalhos</a>
            <router-link to="/contato" class="nav-link" @click.native="fecharNavMobile">Contato</router-link>
          </div>
          <div class="logo-central">
            <router-link to="/" class="logo-link" @click.native="fecharNavMobile">
              <img :src="logo" alt="Mazinha Fotografias" class="logo-img"/>
            </router-link>
          </div>
          <div class="nav-group nav-dir">
            <router-link to="/sobre" class="nav-link" @click.native="fecharNavMobile">Sobre mim</router-link>
            <a href="https://mazinhafotografias.com.br/links/" class="nav-link" @click="fecharNavMobile">Eventos</a>
          </div>
          <a href="https://www.facebook.com/mazinha.nogueira" target="_blank" rel="noopener" class="icon-link" aria-label="Facebook">
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path fill="#1877F3" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 10.995 10.125 11.854v-8.385H7.078V12.07h3.047V9.412c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.265h3.328l-.532 3.472h-2.796v8.385C19.612 23.068 24 18.092 24 12.073"/>
              <path fill="#FFF" d="M16.671 15.542l.532-3.472h-3.328v-2.265c0-.949.465-1.874 1.956-1.874h1.513V5.978s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.658H7.078v3.462h3.047v8.385a12.07 12.0 0 0 0 1.875.144c.637 0 1.262-.05 1.875-.144v-8.385h2.796z"/>
            </svg>
          </a>
          <a href="https://instagram.com/mazinhafotografias" target="_blank" rel="noopener" class="icon-link" aria-label="Instagram">
            <svg width="22" height="22" viewBox="0 0 24 24">
              <radialGradient id="insta-gradient" cx="1.5" cy="1.5" r="1.5" gradientTransform="matrix(8 0 0 8 4 4)" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#f9ce34"/>
                <stop offset="50%" stop-color="#ee2a7b"/>
                <stop offset="100%" stop-color="#6228d7"/>
              </radialGradient>
              <path fill="url(#insta-gradient)" d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.241-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.775.131 4.602.414 3.635 1.381c-.967.967-1.25 2.14-1.309 3.417C2.013 8.332 2 8.741 2 12c0 3.259.013 3.668.072 4.948.059 1.277.342 2.45 1.309 3.417.967.967 2.14 1.25 3.417 1.309C8.332 23.987 8.741 24 12 24c3.259 0 3.668-.013 4.948-.072 1.277-.059 2.45-.342 3.417-1.309.967-.967 1.25-2.14 1.309-3.417.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.277-.342-2.45-1.309-3.417-.967-.967-2.14-1.25-3.417-1.309C15.668.013 15.259 0 12 0zm0 5.838A6.162 6.162 0 0 0 5.838 12 6.162 6.162 0 0 0 12 18.162 6.162 6.162 0 0 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.162A4 4 0 1 1 12 8a4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/>
            </svg>
          </a>
          <a :href="whatsapp" target="_blank" rel="noopener" class="icon-link" aria-label="WhatsApp">
            <svg width="22" height="22" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="12" fill="#25D366"/>
              <path fill="#FFF" d="M10.52 3.48A11.78 11.78 0 0 0 12.01.25C6.13.25 1.01 5.37 1.01 11.25c0 1.99.52 3.94 1.51 5.67L.25 23.75l7.01-2.23a11.2 11.2 0 0 0 4.75 1.09h.01c5.88 0 10.99-5.12 10.99-11S18.89.25 12.01.25zm0 20.5c-1.53 0-3.03-.37-4.37-1.08l-.31-.16-4.16 1.32 1.36-4.05-.2-.32A9.25 9.25 0 0 1 2.01 11.25c0-5.01 4.08-9.09 9.09-9.09 5.01 0 9.09 4.08 9.09 9.09 0 5.01-4.08 9.09-9.09 9.09zm5.13-6.54c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.4-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.18-.29.28-.48.09-.19.05-.36-.02-.5-.07-.14-.61-1.47-.84-2.01-.22-.54-.45-.47-.61-.48-.16-.01-.36-.01-.56-.01-.19 0-.5.07-.76.36-.26.29-1 1-.97 2.43.03 1.43 1.04 2.81 1.19 3 .15.19 2.05 3.14 5.01 4.28.7.3 1.25.48 1.68.61.71.23 1.36.2 1.87.12.57-.09 1.65-.67 1.88-1.32.23-.65.23-1.21.16-1.32-.07-.11-.25-.18-.53-.32z"/>
            </svg>
          </a>
        </nav>
        <router-link to="/" class="logo-mobile-header">
          <img :src="logo" alt="Mazinha Fotografias" class="logo-img-mobile"/>
        </router-link>  
        <button class="btn-mobile-nav" :aria-label="navMobileAberto ? 'Fechar menu' : 'Abrir menu'" @click="navMobileAberto = !navMobileAberto" v-if="mostrarBotaoMobile">
          <span v-if="!navMobileAberto">☰</span>
          <span v-else>✕</span>
        </button>
      </div>

    </header>
    <router-view />
    <Rodape />

    <a :href="whatsapp" target="_blank" rel="noopener" class="btn-whatsapp-flutuante" aria-label="Agendar pelo WhatsApp">
      <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.43 9.43 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43M20.07 3.98A11.27 11.27 0 0 0 12.05.66C5.8.66.72 5.74.72 11.99c0 2 .52 3.95 1.52 5.66L.62 23.5l5.99-1.57a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.31-8.01"/></svg>
    </a>
    <transition name="fade">
      <button v-if="showScrollButton" @click="scrollToTop" class="btn-scroll-top" aria-label="Voltar ao topo">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7"/>
        </svg>
      </button>
    </transition>

    <audio ref="backgroundMusic" loop preload="none">
      <source src="/musica-fundo.mp3" type="audio/mpeg">
        Seu navegador não suporta o elemento de áudio.
    </audio>
    <div class="music-controls-wrapper">
      <transition name="slide-fade-vertical">
      <input 
        v-if="isMusicPlaying"
        type="range" 
        min="0" 
        max="1" 
        step="0.01" 
        v-model="volumeLevel" 
        @input="setVolume"
        class="volume-slider"
      >
      </transition>
      
      <button @click="toggleMusic" class="btn-music-toggle" :aria-label="isMusicPlaying ? 'Pausar música' : 'Tocar música'">
        <svg v-if="!isMusicPlaying" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
      </button>
    </div>

  </div>
</template>

<script>
import logo from '../src/assets/logo3.png'
import Rodape from '@/components/Rodape.vue'
import { linkWhatsapp } from '@/data/contato.js'

const MUSIC_STORAGE_KEY = 'mazinha_music_state'
const MUSIC_RESUME_WINDOW_MS = 30 * 60 * 1000

export default {
  name: 'App',
  components: { Rodape },
  data() {
    return {
      navMobileAberto: false,
      logo,
      whatsapp: linkWhatsapp(),
      isMobile: window.innerWidth <= 900,
      showScrollButton: false,
      isMusicPlaying: false,
      volumeLevel: 0.1,
      lastMusicSaveAt: 0,
      pendingResumeHandler: null
    };
  },
  computed: {
    mostrarBotaoMobile() {
      return this.isMobile;
    }
  },
  methods: {
    fecharNavMobile() {
      if (this.mostrarBotaoMobile) {
        this.navMobileAberto = false;
      }
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    handleScroll() {
      if(window.scrollY > 200) {
        this.showScrollButton = true;
      } else {
        this.showScrollButton = false;
      }
    },
    clearPendingMusicResume() {
      if (!this.pendingResumeHandler) return;
      window.removeEventListener('pointerdown', this.pendingResumeHandler);
      window.removeEventListener('keydown', this.pendingResumeHandler);
      this.pendingResumeHandler = null;
    },
    readMusicState() {
      try {
        const raw = localStorage.getItem(MUSIC_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },
    saveMusicState(playingOverride = null) {
      const audio = this.$refs.backgroundMusic;
      if (!audio) return;
      const playing = playingOverride !== null ? Boolean(playingOverride) : !audio.paused;
      try {
        localStorage.setItem(
          MUSIC_STORAGE_KEY,
          JSON.stringify({
            playing,
            volume: Number(this.volumeLevel),
            currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
            updatedAt: Date.now()
          })
        );
      } catch {
        // Ignora erro de storage em navegação privada
      }
    },
    handleMusicTimeUpdate() {
      const now = Date.now();
      if (now - this.lastMusicSaveAt >= 1000) {
        this.lastMusicSaveAt = now;
        this.saveMusicState(true);
      }
    },
    handlePageHide() {
      this.saveMusicState();
    },
    toggleMusic() {
      const audio = this.$refs.backgroundMusic;
      if (!audio) return;
      this.clearPendingMusicResume();
      if (!audio.paused) {
        audio.pause();
        this.isMusicPlaying = false;
        this.saveMusicState(false);
      } else {
        audio.volume = Number(this.volumeLevel);
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              this.isMusicPlaying = true;
              this.saveMusicState(true);
            })
            .catch(() => {
              this.isMusicPlaying = false;
            });
        } else {
          this.isMusicPlaying = true;
          this.saveMusicState(true);
        }
      }
    },
    setVolume() {
      const audio = this.$refs.backgroundMusic;
      if (!audio) return;
      audio.volume = Number(this.volumeLevel);
      this.saveMusicState();
    },
    restoreMusicState() {
      const audio = this.$refs.backgroundMusic;
      if (!audio) return;
      const saved = this.readMusicState();
      if (saved && typeof saved.volume === 'number' && !Number.isNaN(saved.volume)) {
        this.volumeLevel = Math.min(1, Math.max(0, saved.volume));
      }
      audio.volume = Number(this.volumeLevel);

      const shouldResume =
        saved &&
        saved.playing === true &&
        typeof saved.updatedAt === 'number' &&
        Date.now() - saved.updatedAt < MUSIC_RESUME_WINDOW_MS;

      if (!shouldResume) return;

      const targetTime = typeof saved.currentTime === 'number' && saved.currentTime > 0 ? saved.currentTime : 0;
      const seekAndPlay = () => {
        if (targetTime > 0) {
          try {
            audio.currentTime = targetTime;
          } catch {
            // Aguarda metadados se ainda não carregou
          }
        }
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            this.isMusicPlaying = true;
            this.saveMusicState(true);
          }).catch(() => {
            this.isMusicPlaying = false;
            this.pendingResumeHandler = (event) => {
              if (event.target && event.target.closest && event.target.closest('.btn-music-toggle')) {
                this.clearPendingMusicResume();
                return;
              }
              this.clearPendingMusicResume();
              audio.volume = Number(this.volumeLevel);
              if (targetTime > 0 && audio.currentTime < 1) {
                try { audio.currentTime = targetTime; } catch {}
              }
              audio.play().then(() => {
                this.isMusicPlaying = true;
                this.saveMusicState(true);
              }).catch(() => {});
            };
            window.addEventListener('pointerdown', this.pendingResumeHandler, { once: true });
            window.addEventListener('keydown', this.pendingResumeHandler, { once: true });
          });
        }
      };

      if (targetTime > 0 && audio.readyState < 1) {
        audio.addEventListener(
          'loadedmetadata',
          () => {
            try {
              audio.currentTime = Math.min(targetTime, Math.max(0, (audio.duration || targetTime) - 0.5));
            } catch {}
          },
          { once: true }
        );
      }
      seekAndPlay();
    }
  },
  mounted() {
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 900;
      if (!this.mostrarBotaoMobile) {
        this.navMobileAberto = false;
      }
    });
    window.addEventListener('scroll', this.handleScroll);
    window.addEventListener('pagehide', this.handlePageHide);
    window.addEventListener('beforeunload', this.handlePageHide);
    this.$nextTick(() => {
      const audio = this.$refs.backgroundMusic;
      if (!audio) return;
      audio.addEventListener('play', () => { this.isMusicPlaying = true; });
      audio.addEventListener('pause', () => { this.isMusicPlaying = false; });
      audio.addEventListener('timeupdate', this.handleMusicTimeUpdate);
      this.restoreMusicState();
    });
  },
  beforeUnmount() {
    this.clearPendingMusicResume();
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('pagehide', this.handlePageHide);
    window.removeEventListener('beforeunload', this.handlePageHide);
  }
};
</script>



<style scoped>
@import "style.css";

.novo-topo {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  min-width: 0;
  background: rgba(255,255,255,0.85);
  box-shadow: 0 2px 16px 0 rgba(0,0,0,0.10);
  z-index: 1000;
  backdrop-filter: blur(16px);
  border-bottom: 1.5px solid #f3e6e6;
  transition: background 0.3s, box-shadow 0.3s;
}
.container-nav {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100px;
  padding: 0 2rem;
  /*position: relative;*/

}
/*
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  gap: 2rem;
  padding: 0 2.5rem;
  min-width: 0;
  background: transparent;
  transition: all 0.3s;
}*/

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: center; /* Centraliza os itens de link */
  gap: 1.5rem;
  width: 100%;
}

.nav-group {
  display: flex;
  align-items: center;
  gap: 1rem;
}
/*
  .nav-esq {
  justify-content: flex-end;
  flex: 1 1 0;
  }

.nav-dir {
  justify-content: flex-start;
  flex: 1 1 1;
}*/
.logo-mobile-header {
  display: none;
}

.logo-central {
  /*
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  min-width: 0;
  z-index: 2;*/
  order: 0;
}

.logo-img {
  height: 170px;
  max-width: 500px;
  margin: 0 2vw;
  display: block;
  filter: drop-shadow(0 2px 8px rgba(0,0,0,0.07));
  transition: height 0.2s, max-width 0.2s;
}
.nav-link {
  font-weight: 500;
  color: #3d2c2c;
  text-decoration: none;
  padding: 0.5rem 1.1rem;
  border-radius: 22px;
  transition: background 0.18s, color 0.18s;
  font-size: 1.13rem;
  display: flex;
  align-items: center;
  min-width: 0;
  white-space: nowrap;
  letter-spacing: 0.01em;
}
.nav-link:hover,
.nav-link:not(.nav-link--inicio).router-link-active {
  background: #f3e6e6;
  color: #c77b7b;
}
.nav-link:not(.nav-link--inicio).router-link-active {
  font-weight: 600;
}
.icon-link {
  display: flex;
  align-items: center;
  color: #3d2c2c;
  margin-left: 0.5rem;
  transition: color 0.18s, background 0.18s;
  font-size: 1.2rem;
  border-radius: 50%;
  padding: 0.3rem;
}
.icon-link:hover {
  color: #fff;
  background: #c77b7b;
}
.btn-mobile-nav {
  display: none;
}
.hero {
  margin-top: 120px;
}
body {
  background: #f7f7f7;
}

/* Espaço inferior para não esconder conteúdo atrás do rodapé */
#app {
  padding-bottom: 60px;
}

@media (max-width: 1100px) {
  .container-nav {
    max-width: 98vw;
    padding: 0 1vw;
  }
  .nav-bar {
    padding: 0 1vw;
  }
  .logo-img {
    height: 120px;
    max-width: 140px;
  }
}

@media (max-width: 900px) {

  .nav-bar .logo-central {
  display: none;
  }

  .container-nav {
    justify-content: space-between;
    height: 70px;
    padding: 0 1rem;
  }
  
  .nav-bar {
    
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(255,255,255,0.98);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2.2rem;
    z-index: 2000;
    transform: translateY(-100vh);
    opacity: 0;
    pointer-events: none;
    transition: transform 0.3s ease, opacity 0.3s ease;
    padding: 0;
    
  }

  
  .nav-bar.nav-mobile {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }
  .nav-group {
    /*
    flex-direction: column;
    gap: 1.2rem;
    */
    display: contents;
  }
  .logo-img {
    height: 50px;

    margin: 0;
  }


  .btn-mobile-nav {
    display: flex;
    position: absolute;
    
    right: 18px;
    z-index: 3000;
    background: #c77b7b;
    color: #fff;
    border: none;
    border-radius: 24px;  
    padding: 0.4rem 1rem;
    margin-right: 30px;
    font-size: 1.2rem;
/*    font-weight: 600;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);*/
    cursor: pointer;
    /*
    transition: background 0.2s;*/
  }
  
.logo-mobile-header{
  display: block;
}
.logo-img-mobile{
  width: 150px;
}

  .btn-mobile-nav:active {
    background: #a05a5a;
  }
  .nav-link {
    font-size: 1.1rem;
    padding: 0.7rem 1.2rem;
  }
  .icon-link {
    font-size: 1.3rem;
    margin-left: 0;
    margin-top: 0.5rem;
  }
}

@media (max-width: 600px) {
  .novo-topo {
    padding: 0.8rem 0.8rem;
    background: rgba(255,255,255,0.5);
  }
  .container-nav {
    height: 54px;
  }
  .logo-img-mobile {
   
    max-width: 100px;
  }
  .nav-link {
    font-size: 0.97rem;
    padding: 0.3rem 0.7rem;
  }
  #app {
    padding-bottom: 60px;
  }
}

/* ============================================== */
/* === ESTILO PARA O BOTÃO 'VOLTAR AO TOPO' === */
/* ============================================== */

.btn-scroll-top {
  position: fixed; /* Fixa o botão na tela */
  bottom: 6.5rem;  /* acima do botão do WhatsApp */
  right: 2rem;     /* Distância da direita */
  z-index: 100;    /* Garante que fique sobre outros elementos */
  
  width: 50px;     /* Largura */
  height: 50px;    /* Altura */
  padding: 0;
  
  background-color: #c77b7b; /* Cor principal do seu site */
  color: #fff;              /* Cor do ícone */
  
  border: none;
  border-radius: 50%; /* Deixa o botão perfeitamente redondo */
  
  display: flex;
  justify-content: center;
  align-items: center;
  
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: background-color 0.2s, transform 0.2s;
}

.btn-scroll-top:hover {
  background-color: #a05a5a; /* Cor um pouco mais escura ao passar o mouse */
  transform: translateY(-3px); /* Efeito de "levantar" */
}

.btn-scroll-top:focus {
  outline: none;
}

.btn-scroll-top:focus-visible {
  outline: 2px solid #3d2c2c;
  outline-offset: 2px;
}

/* --- Animação de Fade (aparecer e desaparecer suavemente) --- */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.btn-music-toggle {
  position: fixed;
  /* top: 9rem; Posicionado no canto superior esquerdo */
  bottom: 2rem;
  left: 2rem; /* Posicionado no canto inferior esquerdo */
  z-index: 100;
    
  width: 50px; 
  height: 50px;
  padding: 0;
  
  background-color: #c77b7b; /* Cor escura para diferenciar */
  color: #fff;
  
  border: none;
  border-radius: 50%;
  
  display: flex;
  justify-content: center;
  align-items: center;
  
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s, background-color 0.2s;
}

.btn-music-toggle:hover {
  background-color: #a05a5a;
  transform: scale(1.1);
}

.btn-music-toggle:focus {
  outline: none;
}

.btn-music-toggle:focus-visible {
  outline: 2px solid #3d2c2c;
  outline-offset: 2px;
}

.btn-music-toggle svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.music-controls-wrapper {
  position: fixed;
  bottom: 5rem;
  left: 2rem;
  z-index: 100;
  display: flex;
  flex-direction: column; /* Organiza em coluna */
  align-items: center;
  
}
.volume-slider {
  /* -webkit-appearance: none;  */
  width:100px; /* Largura do slider */
  height: 10px; /* Altura do slider */
  border-radius: 10px; /* Bordas arredondadas */
  background: #c77b7b; /* Cor de fundo */
  accent-color: #c77b7b;
  cursor: pointer;
  rotate: 270deg; /* Rotaciona o controle de volume */
  margin-left: -1.55rem;
  margin-bottom: 3.5rem;
}


/* ===== Botão flutuante do WhatsApp ===== */
.btn-whatsapp-flutuante {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 100;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s, background-color 0.2s;
  animation: whatsapp-pulso 2.5s ease-out 1.5s 2;
}
.btn-whatsapp-flutuante:hover {
  background: #1ebe5a;
  color: #fff;
  transform: scale(1.08);
}
@keyframes whatsapp-pulso {
  0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6); }
  100% { box-shadow: 0 0 0 18px rgba(37, 211, 102, 0); }
}
@media (max-width: 600px) {
  .btn-whatsapp-flutuante { bottom: 1.2rem; right: 1.2rem; width: 56px; height: 56px; }
  .btn-scroll-top { bottom: 5.4rem; right: 1.5rem; width: 44px; height: 44px; }
}
</style>
