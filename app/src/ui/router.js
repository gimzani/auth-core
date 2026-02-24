//-----------------------------------------------------------------------
import { createRouter, createWebHistory } from 'vue-router';
//-----------------------------------------------------------------------
// route components  (pages)
import HomePage from '/src/ui/pages/HomePage.vue'
import AppSetupPage from '/src/ui/pages/AppSetupPage.vue'
import AuthenticationPage from '/src/ui/pages/AuthenticationPage.vue'
import DashboardPage from '/src/ui/pages/DashboardPage.vue'
import FourOhFourPage from '/src/ui/pages/FourOhFourPage.vue'
//-----------------------------------------------------------------------
const appRoutes = [
  { path: '/', redirect: '/auth' },
  { path: '/home', name: 'HomePage', component: HomePage },
  { path: '/auth', name: 'AuthenticationPage', component: AuthenticationPage },
  { path: '/dashboard', name: 'DashboardPage', component: DashboardPage },
  { path: '/setup', name: 'AppSetupPage', component: AppSetupPage },
  { path: '/404', name: 'FourOhFourPage', component: FourOhFourPage },
];
//-----------------------------------------------------------------------
const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...appRoutes,
    ...[{
      path: '/:catchAll(.*)', beforeEnter: (to, from, next) => {
        if (to.path.startsWith('/user-data')) {
          // ...and let the browser fetch the resource normally
          window.location.href = to.fullPath;
          return;
        }
        next('/404');
      }
    }]
  ]
})
//-----------------------------------------------------------------------
export default router;
//-----------------------------------------------------------------------