import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import VIfView from '../views/VIfView.vue'
import VShowView from '../views/VShowView.vue'
import VForView from '../views/VForView.vue'
import VBindKeyView from '../views/VBindKeyView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/v-if', component: VIfView },
  { path: '/v-show', component: VShowView },
  { path: '/v-for', component: VForView },
  { path: '/v-bind-key', component: VBindKeyView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router