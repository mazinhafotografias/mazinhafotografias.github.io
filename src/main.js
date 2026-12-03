import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebHashHistory } from 'vue-router'

import Home from './view/Home.vue'
import Sobre from './view/Sobre.vue'
import Trabalhos from './view/Trabalhos.vue'
import Contato from './view/Contato.vue'
import { buscarAlbum } from './data/albuns.js'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/trabalhos', name: 'trabalhos', component: Trabalhos },
  { path: '/sobre', name: 'sobre', component: Sobre },
  { path: '/contato', name: 'contato', component: Contato },

  // Um álbum para cada pasta listada em src/data/albuns.js (ex.: /trabalhos/casamento)
  {
    path: '/trabalhos/:pasta',
    name: 'album',
    component: () => import('./view/Album.vue'),
    props: true,
  },

  // Endereço desconhecido volta para o início
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  // Ao trocar de página, começa do topo (e o botão "voltar" do navegador volta para onde estava)
  scrollBehavior: (to, from, posicaoSalva) => posicaoSalva || { top: 0 },
})

// Álbum que não existe volta para a lista de trabalhos
// (global, porque o beforeEnter não roda ao trocar de um álbum para outro)
router.beforeEach((to) => {
  if (to.name === 'album' && !buscarAlbum(to.params.pasta)) return '/trabalhos'
})

createApp(App).use(router).mount('#app')
