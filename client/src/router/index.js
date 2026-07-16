import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Build from '../views/Build.vue';
import Preview from '../views/Preview.vue';

// --- Vue Router: maps URL paths to page components ---
const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/build', name: 'build', component: Build },
  { path: '/preview', name: 'preview', component: Preview },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
