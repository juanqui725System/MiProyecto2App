import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import HomePage from '../views/HomePage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/estudiantes',
    name: 'Estudiantes',
    component: () => import('../views/Registros/Estudiantes.vue'),
  },
  {
    path: '/cursos',
    name: 'Cursos',
    component: () => import('../views/Registros/Cursos.vue'),
  },
  {
    path: '/libros',
    name: 'Libros',
    component: () => import('../views/Registros/Libros.vue'),
  },
  {
    path: '/usuarios',
    name: 'Usuarios',
    component: () => import('../views/Registros/Usuarios.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
