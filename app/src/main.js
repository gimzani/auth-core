//---------------------------------------
import { createApp } from 'vue'
import { RegleVuePlugin } from '@regle/core';
//---------------------------------------
import router from './ui/router.js'
import App from './App.vue'
//---------------------------------------
import './styles/main.scss'
//---------------------------------------
const app = createApp(App);
app.use(RegleVuePlugin);
app.use(router);
app.mount('#app')
