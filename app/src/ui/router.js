//-----------------------------------------------------------------------
import { createRouter, createWebHistory } from 'vue-router';
//-----------------------------------------------------------------------
// route components  (pages)
import HomePage from '/src/ui/pages/HomePage.vue'
import AppSetupPage from '/src/ui/pages/AppSetupPage.vue'
import AuthenticationPage from '/src/ui/pages/AuthenticationPage.vue'
import AuthenticationKeyPage from '/src/ui/pages/AuthenticationKeyPage.vue'
import ActivationPage from '/src/ui/pages/ActivationPage.vue'
import DashboardPage from '/src/ui/pages/DashboardPage.vue'
import AdminPage from '/src/ui/pages/AdminPage.vue'
import UserAccountManagerPage from '/src/ui/pages/UserAccountManagerPage.vue'
import FourOhFourPage from '/src/ui/pages/FourOhFourPage.vue'
//-----------------------------------------------------------------------
const appRoutes = [
  { path: '/', redirect: '/setup' },
  { path: '/home', name: 'HomePage', component: HomePage },

  { path: '/dashboard', name: 'DashboardPage', component: DashboardPage },
  { path: '/admin', name: 'AdminPage', component: AdminPage },
  { path: '/user-accounts', name: 'UserAccountManagerPage', component: UserAccountManagerPage },
  { path: '/setup', name: 'AppSetupPage', component: AppSetupPage },
  { path: '/404', name: 'FourOhFourPage', component: FourOhFourPage },
];
//-----------------------------------------
const authRoutes = [  
  { path: '/auth', name: 'AuthenticationPage', component: AuthenticationPage },
  { path: '/auth-key', name: 'AuthenticationKeyPage', component: AuthenticationKeyPage },
  { path: '/activate', name: 'ActivationPage', component: ActivationPage },
];
//-----------------------------------------------------------------------
const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...appRoutes,
    ...authRoutes,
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