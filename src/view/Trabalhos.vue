<template>
  <section class="trabalhos-container">
    <div class="trabalhos-header">
      <!--<h1>Meu Portfólio</h1>-->
      <p>Confira uma pequena amostra das mais de 10.000 histórias 
          que tive o privilégio de eternizar ao longo de 25 anos de carreira.</p>
    </div>

    <div class="galeria-grid">
      <router-link v-for="album in albuns" :key="album.id" :to="album.url" class="album-card">
        
        <img :src="album.imagemCapa" :alt="album.titulo" class="album-imagem" loading="lazy" decoding="async" />
        
        <div class="album-overlay">
          <h3 class="album-titulo">{{ album.titulo }}</h3>
          <span class="album-icona">+</span>
        </div>

      </router-link>
    </div>
  </section>
</template>

<script>
// Importe as imagens de capa que você vai usar.
// Crie uma pasta como 'src/assets/trabalhos/' e coloque suas imagens lá.
import capaGestante from '@/assets/trabalhos/capa-gestante.jpg';
import capaNewborn from '@/assets/trabalhos/capa-newborn.jpg';
import capaCasamento from '@/assets/trabalhos/capa-casamento.jpg';
import capaEstudio from '@/assets/trabalhos/capa-estudio.jpg';
import capaExterno from '@/assets/trabalhos/capa-externo.jpg';
import capaAniversario from '@/assets/trabalhos/capa-aniversario.jpg';
import capaABC from '@/assets/trabalhos/capa-abc.jpg';
import capaFormatura from '@/assets/trabalhos/capa-formatura.jpg';

export default {
  name: 'Trabalhos',
  data() {
    return {
      albuns: [
        {
          id: 1,
          titulo: 'ABC',
          imagemCapa: capaABC,
          url: '/trabalhos/abc'
        },
        {
          id: 2,
          titulo: 'ANIVERSÁRIO',
          imagemCapa: capaAniversario,
          url: '/trabalhos/aniversario'
        },
        {
          id: 3,
          titulo: 'CASAMENTO',
          imagemCapa: capaCasamento,
          url: '/trabalhos/casamento'
        },
        {
          id: 4,
          titulo: 'ENSAIO EM ESTÚDIO',
          imagemCapa: capaEstudio,
          url: '/trabalhos/estudio'
        },
        {
          id: 5,
          titulo: 'ENSAIO EXTERNO',
          imagemCapa: capaExterno,
          url: '/trabalhos/externo'
        },
        {
          id: 6,
          titulo: 'FORMATURA',
          imagemCapa: capaFormatura,
          url: '/trabalhos/formatura'
        },
        {
          id: 7,
          titulo: 'ENSAIO GESTANTE',
          imagemCapa: capaGestante,
          url: '/trabalhos/gestante'
        },
        {
          id: 8,
          titulo: 'NEWBORN',
          imagemCapa: capaNewborn,
          url: '/trabalhos/newborn'
        }
      ]
    };
  }
};
</script>

<style scoped>
.trabalhos-container {
  max-width: 1200px;
  margin: 120px auto 0;
  padding: 2rem 1.5rem;
  text-align: center;
}

.trabalhos-header h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #3d2c2c;
}

.trabalhos-header p {
  font-size: 1.1rem;
  color: #666;
  margin-top: 0.5rem;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

/* A Grade da Galeria */
.galeria-grid {
  display: grid;
  /* Cria colunas responsivas: elas terão no mínimo 300px e ocuparão o espaço igualmente */
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

/* O Card de cada Álbum */
.album-card {
  position: relative; /* Essencial para a sobreposição funcionar */
  display: block;
  overflow: hidden; /* Esconde partes da imagem que saem do card no zoom */
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  cursor: pointer;
  aspect-ratio: 1 / 1; /* Força o card a ser um quadrado perfeito */
}

/* A Imagem de Fundo do Card */
.album-imagem {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Garante que a imagem preencha o card sem distorcer */
  transition: transform 0.4s ease;
}

/* A Sobreposição (Overlay) que aparece com o mouse */
.album-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  
  background-color: rgba(0, 0, 0, 0.5); /* Fundo preto semi-transparente */
  color: #fff;
  
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  
  opacity: 0; /* Escondido por padrão */
  transition: opacity 0.4s ease;
}

.album-titulo {
  font-size: 1.2rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
}

.album-icona {
  font-size: 2rem;
  font-weight: 300;
}

/* Efeito Hover: O que acontece ao passar o mouse */
.album-card:hover .album-overlay {
  opacity: 1; /* Mostra a sobreposição */
}

.album-card:hover .album-imagem {
  transform: scale(1.05); /* Aplica um leve zoom na imagem */
}

@media (max-width: 900px) {

    .album-imagem {
    transform: scale(1.05); /* Aplica um leve zoom na imagem */
  }
  .album-overlay {
    opacity: 0.7; /* Mostra a sobreposição */
  }

}

/* Ajustes para celular */
@media (max-width: 600px) {
  .trabalhos-container {
    margin-top: 80px;
    padding: 1rem;
  }
  .galeria-grid {
    gap: 1rem;
  }
}
</style>
