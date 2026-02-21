# auth-core app





# Vue App Setup

The following sections show how to set up a vue app.

## Main.js

All apps start with ```main.js```, which is used to bind everything together.

This is an example of an advanced setup:

```js
// main.js
//---------------------------------------------------------- root imports
import { createApp } from 'vue'
import { createPinia } from 'pinia'
//---------------------------------------------------------- dependencies
import router from './ui/router.js'
import AppIcons from 'src/code/app/AppIcons.js'
import serverApis from './code/app/ServerApis.js'
import App from './App.vue'
//---------------------------------------------------------- 3rd party css
import "toastify-js/src/toastify.css";
//------------------------------- app css
import './styles/main.scss';
//---------------------------------------------------------- pinia store setup apis
const pinia = createPinia();
pinia.use(({store}) => {  
  store.api = markRaw(serverApis);
});
//----------------------------------------------------------
// APP
//----------------------------------------------------------
const app = createApp(App);
//----------------------------------------------------------  bootstrap pinia stores
app.use(pinia);
const appStore = useAppStore();      // call store functions
await appStore.bootstrap();          // before ui loads.
//----------------------------------------------------------  load dependencies
app.use(AppIcons);
app.use(router);
//----------------------------------------------------------  mount app
app.mount('#app');

```

## Vue Router

```router.js``` shhould be set up next.

I like to use objects to set up routes, then pass them into the router's constructor 
methods.

This is an example of a router setup with route guards:

```js
//-----------------------------------------------------------------------
import { createRouter, createWebHistory } from 'vue-router';
//-----------------------------------------------------------------------
// route components  (pages)
import HomePage from './pages/HomePage.vue'
import AuthenticationPage from './pages/AuthenticationPage.vue'
import FourOhFourPage from './pages/FourOhFourPage.vue'
//-----------------------------------------------------------------------
const appRoutes = [
  { path: '/', redirect: '/home' },         // root is usually a redirect
  { path: '/home', name: 'HomePage', component: HomePage },
  { path: '/auth', name: 'AuthenticationPage', component: AuthenticationPage },
  { path: '/404', name: 'FourOhFourPage', component: FourOhFourPage },
];
//-----------------------------------------------------------------------
const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...appRoutes,
    ...[{   // api-server specific routes go here...
      path: '/:catchAll(.*)', beforeEnter: (to, from, next) => {
        if (to.path.startsWith('/user-data')) {  // <- we serve content from this folder
          // ...and let the browser fetch the resource normally
          window.location.href = to.fullPath;
          return;
        }
        next('/404');  // and if we can't find it - do this.
      }
    }]
  ]
})
//-----------------------------------------------------------------------
router.beforeEach((to) => {                      // router guards go last
  const appStore = useAppStore();
  if (!appStore.ready) return false;
  if (to.meta.requiresAuth && !appStore.userInfo) {
    return '/auth'
  }
})
//-----------------------------------------------------------------------
export default router;
//-----------------------------------------------------------------------
```



# Vite Setup



This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
