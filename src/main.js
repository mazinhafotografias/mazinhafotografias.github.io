import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createRouter, createWebHashHistory } from 'vue-router'

import Sobre from './view/Sobre.vue'
import Trabalhos from './view/Trabalhos.vue'
import Contato from './view/Contato.vue'


import Home from './view/Home.vue'


const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/trabalhos', name: 'trabalhos', component: Trabalhos },
  { path: '/sobre', name: 'sobre', component: Sobre },
  { path: '/contato', name: 'contato', component: Contato },


  {
    path: '/trabalhos/abc',
    name: 'Abc',
    component: () => import('./view/albuns/abc.vue')
  },
  {
    path: '/trabalhos/aniversario',
    name: 'Aniversario',
    component: () => import('./view/albuns/aniversario.vue')
  },
  {
    path: '/trabalhos/casamento',
    name: 'Casamento',
    component: () => import('./view/albuns/casamento.vue')
  },
  {
    path: '/trabalhos/estudio',
    name: 'Estudio',
    component: () => import('./view/albuns/estudio.vue')
  },
  {
    path: '/trabalhos/externo',
    name: 'Externo',
    component: () => import('./view/albuns/externo.vue')
  },
  {
    path: '/trabalhos/formatura',
    name: 'Formatura',
    component: () => import('./view/albuns/formatura.vue')
  },
  {
    path: '/trabalhos/gestante',
    name: 'Gestante',
    component: () => import('./view/albuns/gestante.vue')
  },
  {
    path: '/trabalhos/newborn',
    name: 'Newborn',
    component: () => import('./view/albuns/newborn.vue')
  }


]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

createApp(App).use(router).mount('#app')
