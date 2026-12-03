<template>
  <div class="album-pagina">
    <header class="album-header">
      <h1>Ensaio de Formatura</h1>
      <p>Um capítulo encerrado e um novo começo à vista. Celebre sua conquista acadêmica com um ensaio que eternize todo o esforço, dedicação e alegria dessa grande vitória.</p>
      <router-link to="/trabalhos" class="voltar-link">Galerias</router-link>
    </header>

    <main class="fotos-grid">
      <div v-for="(foto, index) in fotos" :key="index" class="foto-item">
        <img :src="foto" alt="Foto de Formatura" loading="lazy" decoding="async">
      </div>
    </main>
  </div>
</template>

<script>
// PASSO 3: Importe aqui as fotos do seu ensaio de gestante
import foto1 from '@/assets/formatura/foto1.jpg';
import foto2 from '@/assets/formatura/foto2.jpg';
import foto3 from '@/assets/formatura/foto3.jpg';
import foto4 from '@/assets/formatura/foto4.jpg';
import foto5 from '@/assets/formatura/foto5.jpg';  // Exemplo de mais fotos
import foto6 from '@/assets/formatura/foto6.jpg'; // Exemplo de mais fotos
import foto7 from '@/assets/formatura/foto7.jpg';// Exemplo de mais fotos
import foto8 from '@/assets/formatura/foto8.jpg';  // Exemplo de mais fotos
import foto9 from '@/assets/formatura/foto9.jpg';  // Exemplo de mais fotos
import foto10 from '@/assets/formatura/foto10.jpg';  // Exemplo de mais fotos        
import foto11 from '@/assets/formatura/foto11.jpg';  // Ex;

// Adicione quantas fotos quiser...

export default {
  name: 'Formatura',
  data() {
    return {
      // Coloque todas as fotos importadas nesta lista
      fotos: [
        foto1,
        foto2,
        foto3,
        foto4,
        foto5,
        foto6,
        foto7,
        foto8,
        foto9,
        foto10,
        foto11,
        // ...
      ]
    };
  }
}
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

/* Substitua seu .voltar-link e .voltar-link:hover por este bloco */

.voltar-link {
  /* --- Formato e Espaçamento --- */
  display: inline-block;   /* Garante que o padding seja aplicado corretamente */
  padding: 0.75rem 1.5rem; /* Espaçamento interno: vertical e horizontal */
  border-radius: 999px;    /* Um valor bem alto para criar o formato de pílula */
  
  /* --- Cores e Estilo --- */
  background-color: #f3e6e6; /* Um fundo suave, que combina com seu site */
  color: #a05a5a;           /* Uma cor de texto que contrasta bem */
  text-decoration: none;   /* Remove o sublinhado padrão */
  font-weight: 700;
  font-size: 0.9rem;       /* Um tamanho de fonte bom para botões */
  margin-top: 1rem;
  
  /* --- Efeitos e Animações --- */
  box-shadow: 0 9px 9px rgba(0, 0, 0, 0.1); /* Sombra sutil para dar profundidade */
  transition: transform 0.2s ease-out, background-color 0.2s ease-out, box-shadow 0.2s ease-out;
}

.voltar-link:hover {
  /* --- Efeito ao passar o mouse --- */
  background-color: #c77b7b; /* Cor mais forte no hover */
  color: #fff;              /* Texto branco para contrastar */
  transform: translateY(-5px); /* Efeito de "levantar" o botão */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15); /* Sombra mais pronunciada */
  text-decoration: none; /* Garante que não apareça sublinhado no hover */
}

/* Galeria de fotos estilo "Masonry" */
.fotos-grid {
  column-count: 3; /* 3 colunas em telas grandes */
  column-gap: 1rem;
}

.foto-item {
  margin-bottom: 1rem;
  display: inline-block;
  width: 100%;
}

.foto-item img {
  width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

/* Animação de entrada */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Ajustes para tablet */
@media (max-width: 900px) {
  .fotos-grid {
    column-count: 2; /* 2 colunas */
  }
}



/* No final do <style> do seu componente de álbum (ex: Casamento.vue) */

@media (max-width: 600px) {
  .album-header {
    display: flex;       /* Ativamos o flexbox para poder reordenar */
    flex-direction: column; /* Organiza os itens em coluna */
    align-items: center; /* Centraliza tudo */
  }

  .album-header h1 {
    order: 1; /* Item 1 */
    margin-bottom: 0.5rem;
  }
  
  .voltar-link {
    order: 2; /* Item 2 */
    margin-top: 0.5rem;
  }

  .album-header p {
    order: 3; /* Item 3 */
    margin-top: 1.5rem;
  }
}

</style>