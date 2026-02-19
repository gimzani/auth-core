import './styles/main.scss'

import { RegleVuePlugin } from '@regle/core';

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App);
app.use(RegleVuePlugin);
app.mount('#app')
