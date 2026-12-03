<template>
  <section class="contato-container">
    <div class="contato-grid">
      <!-- Coluna Principal (2/3) -->
      <div class="contato-principal">
        <h2 class="secao-titulo">Fale Comigo</h2>
        <div class="lista-contatos">
          <!-- WhatsApp -->
          <a :href="whatsapp" target="_blank" rel="noopener" class="contato-link">
            <span class="contato-icon whatsapp-icon">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.75 13.96c.25.42.43.8.52 1.15.12.45.06.85-.12 1.18-.18.33-.48.6-.9.8-.42.2-.9.3-1.45.3-.58 0-1.18-.15-1.8-.45-.62-.3-1.28-.73-1.98-1.28-.7-.55-1.38-1.2-2-1.92s-1.18-1.5-1.65-2.32c-.48-.82-.78-1.7-.9-2.6-.12-.9-.02-1.68.3-2.3.3-.6.8-1.12 1.45-1.55.25-.18.48-.28.7-.33.22-.05.4-.05.55-.05.22 0 .45.02.68.05.22.03.45.1.68.2.22.1.42.25.6.45.18.2.32.42.42.68.1.25.15.52.15.8 0 .22-.03.45-.08.68-.05.22-.12.42-.2.6-.08.18-.18.35-.28.5-.1.15-.2.28-.28.4-.08.12-.12.2-.12.25s0 .12.03.2c.03.08.08.18.12.28.05.1.1.18.18.25.22.25.48.52.78.82.3.3.58.58.88.82.08.08.15.12.2.15s.12.05.18.05.12,0,.15-.03c.03-.03.08-.05.12-.08.1-.08.2-.15.3-.22.1-.08.2-.15.28-.22.1-.08.18-.12.25-.15.25-.15.5-.22.75-.22.25,0,.5.03.7.08.2.05.4.12.55.2.15.08.28.18.4.28.1.12.2.25.25.4zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.53 0 10-4.48 10-10S17.53 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg>
            </span>
            <span class="contato-label">WhatsApp</span>
          </a>
          <!-- E-mail -->
          <a href="mailto:mazinhaartcores@gmail.com" class="contato-link">
            <span class="contato-icon">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"></path></svg>
            </span>
            <span class="contato-label">Email</span>
          </a>
          <!-- Instagram -->
          <a href="https://instagram.com/mazinhafotografias" target="_blank" rel="noopener" class="contato-link">
            <span class="contato-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </span>
            <span class="contato-label">Instagram</span>
          </a>

        
          <!-- Facebook -->
          <a href="https://facebook.com/mazinha.nogueira" target="_blank" rel="noopener" class="contato-link">
            <span class="contato-icon">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"></path></svg>
            </span>
            <span class="contato-label">Facebook</span>
          </a>
          
        
        </div>
        <span class="contato-msg">Agendamentos são feitos exclusivamente pelo WhatsApp.</span>

        <h2 class="secao-titulo">Suas fotos</h2>
        <p class="contato-msg suas-fotos-msg">Já fez seu ensaio? Acesse e baixe suas fotos pela plataforma:</p>
        <div class="lista-contatos" style="margin: 0 auto;">
          <!-- Fotto -->
          <a href="https://www.fotto.com.br/mazinhafotografias" target="_blank" rel="noopener" class="contato-link">
            <span class="contato-img-icon">
              <img src="/src/assets/logoFotto.jpeg" alt="Fotto" class="util-logo" />
            </span>
            <span class="contato-label">Fotto</span>
          </a>
          <!-- Alboom -->
          <a href="https://mazinhafotografias.alboompro.com/" target="_blank" rel="noopener" class="contato-link">
            <span class="contato-img-icon">
              <img src="/src/assets/logoAlboom.png" alt="Alboom" class="util-logo" />
            </span>
            <span class="contato-label">Alboom</span>
          </a>
          <!-- Banlek -->
          <a href="https://www.banlek.com.br/mazinhafotografias" target="_blank" rel="noopener" class="contato-link">
            <span class="contato-img-icon">
              <img src="/src/assets/logoBanlek.png" alt="Banlek" class="util-logo" />
            </span>
            <span class="contato-label">Banlek</span>
          </a>
          
          
          <!--linktr-->
<!--          <a href="https://linktr.ee/mazinhafotografias" target="_blank" rel="noopener" class="contato-link">
            <span class="contato-icon">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path><path d="M7 12l5 5V7z"></path></svg>
            </span>
            <span class="contato-label">Linktr.ee</span>
          </a>
          -->
        </div>
        <br />
        <div style="display: flex; align-items: center; justify-content: center; gap: 1rem;">
          <a href="https://linktr.ee/mazinhafotografias" target="_blank" rel="noopener">
            <span style="font-size: 1.05rem; font-weight: 600; color: #3d2c2c;">Todos os meus links:</span>
          </a>
          <a href="https://linktr.ee/mazinhafotografias" target="_blank" rel="noopener" class="contato-link" style="padding: 0.1rem 0.2rem;">
            <span class="contato-img-icon">
              <img src="/src/assets/logo-linktree-512.png" alt="Linktr.ee" class="util-logo" />
            </span>
            <span class="contato-label">Linktr.ee</span>
          </a>
        </div>
        
      </div>

      <!-- Coluna de Parcerias (1/3) -->
      <div class="contato-parcerias">
        <h2 class="secao-titulo">Parceiro Oficial</h2>
        <div class="parcerias-logos">
          <!-- Art Cores Digital -->
          <a href="https://wa.me/5588992556496" target="_blank" rel="noopener" class="parceria-link">
            <img src="/src/assets/artcores.png" alt="Art Cores Digital" class="parceria-logo-artcores" />
            <span class="parceria-nome">Art Cores Digital</span>
          </a>
          <!-- Antonio 
          <a href="https://wa.me/5588997248151" target="_blank" rel="noopener" class="parceria-link">
            <img src="/src/assets/antonio.jpeg" alt="Antonio" class="parceria-logo-antonio" />
            <span class="parceria-nome">Antonio</span>
          </a>-->
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { linkWhatsapp } from '@/data/contato.js';

export default {
  name: 'Contato',
  data() {
    return { whatsapp: linkWhatsapp() };
  }
};
</script>
<!--
<style scoped>
.contato-container {
  max-width: 900px;
  margin: 120px auto 0;
  padding: 2.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.contato-titulo {
  font-size: 2rem;
  font-weight: 700;
  color: #3d2c2c;
  margin-bottom: 2.5rem;
  text-align: center;
  letter-spacing: 0.01em;
}
.contato-grid {
  display: flex;
  justify-content: space-between; /* <-- A MÁGICA ACONTECE AQUI */
  align-items: flex-start; /* Alinha os topos das colunas */
  width: 100%;
  margin-top: 1.5rem;
}
.contato-principal {
  width: 80%; /* Define uma largura para a coluna principal */
  /* Remova a propriedade 'flex' */
  display: flex;
  flex-direction: column;
}

.contato-parcerias {
  width: 20%; /* Define uma largura menor para as parcerias */
  /* Remova a propriedade 'flex' */
  border-left: none; /* A borda não é mais necessária, o espaço já separa */
  padding-left: 0; /* O padding também não é mais necessário */
  display: flex;
  flex-direction: column;
  align-items: center; /* Centraliza os logos na coluna menor */
}
/* Adicione esta nova regra para diminuir APENAS o título de Parcerias */
.contato-parcerias .secao-titulo {
  font-size: 1.25rem; /* Menor que o 1.5rem original */
  margin-bottom: 1.2rem; /* Reduzindo um pouco o espaço abaixo */
}
.secao-titulo {
  font-size: 1.5rem;
  font-weight: 600;
  color: #3d2c2c;
  margin-bottom: 1.5rem;
}
.lista-contatos {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 1rem;
}
.contato-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #222;
  text-decoration: none;
  font-size: 1.15rem;
  font-family: 'Inter', Arial, sans-serif;
  transition: transform 0.2s ease-out, color 0.2s;
}
.contato-link:hover {
  transform: translateX(5px);
  color: #1877F3;
}
.contato-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
}
.whatsapp-icon {
  color: #25D366;
}
.contato-label {
  font-size: 1.08rem;
  font-weight: 600;
  color: #3d2c2c;
}
.contato-numero {
  font-size: 1.08rem;
  font-weight: 500;
  color: #1877F3;
  letter-spacing: 0.01em;
}
.contato-info {
  width: 100%;
  text-align: left;
}
.contato-msg {
  font-size: 0.97rem;
  color: #666;
  font-style: italic;
}

.parcerias-logos {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: flex-start;
}

.parceria-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #333;
  transition: transform 0.2s ease-out;
}

.parceria-link:hover {
  transform: scale(1.05);
}

.parceria-logo {
  width: 120px;
  max-width: 100%;
  height: auto;
  margin-bottom: 0.5rem;
}
.parceria-nome {
  font-size: 0.8rem; /* Menor que o 0.9rem original */
  font-weight: 500;
}

.parceria-placeholder {
  /* Estilos para o placeholder, se necessário */
}

@media (max-width: 600px) {
  .contato-container {
    margin-top: 70px;
    padding: 1.2rem 0.3rem 1.2rem 0.3rem;
  }
  .contato-titulo {
    font-size: 1.3rem;
  }
  .contato-link {
    font-size: 1rem;
    gap: 0.6rem;
  }
  .contato-label,
  .contato-numero {
    font-size: 0.97rem;
  }
  .contato-grid {
    flex-direction: column;
    gap: 2.5rem;
  }
  .contato-parcerias {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid #ddd;
    padding-top: 2.5rem;
  }
}
</style>
-->
<style scoped>



.contato-container {
  max-width: 1100px; /* Aumentado para criar mais espaço lateral */
  margin: 120px auto 0;
  padding: 2.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.contato-titulo {
  font-size: 2rem;
  font-weight: 700;
  color: #3d2c2c;
  margin-bottom: 2.5rem;
  text-align: center;
  letter-spacing: 0.01em;
}

.contato-grid {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  gap: 2rem;
}

.contato-principal {
  width: 72%; /* Mais espaço para o conteúdo principal */
  display: flex;
  flex-direction: column;
}

.contato-parcerias {
  width: 22%; /* Menos espaço e mais à direita */
  display: flex;
  flex-direction: column;
  align-items: center;
}

.secao-titulo {
  font-size: 1.5rem;
  font-weight: 600;
  color: #3d2c2c;
  margin-bottom: 1.5rem;
}

.contato-parcerias .secao-titulo {
  font-size: 1.25rem;
  margin-bottom: 1.2rem;
}

/* === ÍCONES DE CONTATO NA HORIZONTAL === */
.lista-contatos {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 1.5rem; /* Diminuído para caber melhor na horizontal */
  margin-bottom: 2rem;
}

.contato-link {
  display: flex;
  align-items: center;
  gap: 0.8rem; /* Diminuído para caber melhor na horizontal */
  color: #222;
  text-decoration: none;
  font-size: 1.1rem;
  font-family: 'Inter', Arial, sans-serif;
  transition: transform 0.2s ease-out, color 0.2s;
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  background-color: rgba(255,255,255,0.3);
}

.contato-link:hover {
  transform: translateY(-3px) scale(1.02);
  background-color: rgba(255,255,255,0.6);
  color: #1877F3;
}

.contato-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  
  width: 24px; /* Ajustado */
  height: 24px; /* Ajustado */
}

.whatsapp-icon {
  color: #25D366;
}

.contato-label {
  font-size: 1rem; /* Diminuído para caber melhor */
  font-weight: 600;
  color: #3d2c2c;
}

.contato-msg {
  font-size: 0.97rem;
  color: #666;
  font-style: italic;
  width: 100%;
}

.parcerias-logos {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
  width: 100%;
}


.parceria-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #333;
  transition: transform 0.2s ease-out;
}

.parceria-link:hover {
  transform: scale(1.05);
}

.parceria-logo {
  width: 120px;
  max-width: 100%;
  height: auto;
  margin-bottom: 0.5rem;
}

.parceria-logo-artcores {
  width: 220px;
  max-width: 100%;
  height: auto;
  margin-bottom: 0.5rem;
}
.parceria-logo-antonio {
  width: 60px; /* Define a largura */
  height: 40px; /* Define a altura */
  border-radius: 10%; /* Deixa a imagem redonda */
   /* Garante que a imagem preencha o círculo sem distorcer */
}

.parceria-nome {
  font-size: 0.8rem;
  font-weight: 500;
}

/* === AJUSTES PARA CELULAR === */
@media (max-width: 768px) {
  .contato-grid {
    flex-direction: column;
    gap: 3rem;
  }

  .contato-principal,
  .contato-parcerias {
    width: 100%;
  }
  
  .lista-contatos {
    flex-wrap: wrap;
    justify-content: center; /* Centraliza os ícones no celular */
  }

  .contato-parcerias {
    padding-top: 2rem;
    border-top: 1px solid #ddd;
    align-items: center;
  }
}

@media (max-width: 600px) {
  .contato-container {
    margin-top: 70px;
    padding: 1.2rem;
  }
  .contato-titulo {
    font-size: 1.3rem;
  }
}
.suas-fotos-msg {
  display: block;
  margin: -0.8rem 0 1.2rem;
}
.contato-img-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}
.util-logo {
  width: 28px;
  height: 28px;
  object-fit: contain;
  border-radius: 7px;
  background: #fff;
  border: 1px solid #e1ebff;
  box-shadow: 0 1px 4px rgba(0,0,0,0.07);
  margin-right: 2px;
}
</style>