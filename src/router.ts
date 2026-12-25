import { createRouter, createWebHistory } from 'vue-router';

import Home from '@/pages/Home.vue';
import Races from '@/pages/Races.vue';

const routerPlugin = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/races',
      name: 'races',
      component: Races
    }
  ]
});
export default routerPlugin;
