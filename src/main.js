import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

import Home from './view/Home.vue'
import Sobre from './view/Sobre.vue'
import Trabalhos from './view/Trabalhos.vue'
import Contato from './view/Contato.vue'
import { buscarAlbum } from './data/albuns.js'
import { SITE, paginaDe } from './data/paginas.js'

// Links antigos com "#" (ex.: /#/sobre) continuam funcionando: viram /sobre
if (location.hash.startsWith('#/')) {
  history.replaceState(null, '', location.hash.slice(1))
}

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/trabalhos', name: 'trabalhos', component: Trabalhos },
  { path: '/sobre', name: 'sobre', component: Sobre },
  { path: '/contato', name: 'contato', component: Contato },

  // Um álbum para cada pasta com fotos (ex.: /trabalhos/abc). Ver src/data/albuns-info.js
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
  history: createWebHistory(),
  routes,
  // Ao trocar de página, começa do topo (e o botão "voltar" do navegador volta para onde estava)
  scrollBehavior: (to, from, posicaoSalva) => posicaoSalva || { top: 0 },
})

// Álbum que não existe (ou ainda sem fotos) volta para a lista de trabalhos
router.beforeEach((to) => {
  if (to.name === 'album' && !buscarAlbum(to.params.pasta)) return '/trabalhos'
})

// Título e descrição de cada página (aba do navegador e Google)
router.afterEach((to) => {
  const pagina = paginaDe(to.path)
  document.title = pagina.titulo
  document.querySelector('meta[name="description"]')?.setAttribute('content', pagina.descricao)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + (to.path === '/' ? '/' : to.path.replace(/\/+$/, '')))
})

createApp(App).use(router).mount('#app')
