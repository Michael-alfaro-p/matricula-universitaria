import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CarreraView from '../views/CarreraView.vue'
import MatriculaView from '../views/MatriculaView.vue'
import DocenteView from '../views/DocenteView.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/carreras', name: 'carreras', component: CarreraView },
  { path: '/matricula', name: 'matricula', component: MatriculaView },
  { path: '/docente', name: 'docente', component: DocenteView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
