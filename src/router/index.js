import { createRouter, createWebHistory } from 'vue-router'
import PedirPedido from '../components/PedirPedido.vue'
import Contacto from '../components/Contacto.vue'

const routes = [
  { path: '/', redirect: '/pedir-pedido' },
  { path: '/pedir-pedido', component: PedirPedido },
  { path: '/contacto', component: Contacto }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
