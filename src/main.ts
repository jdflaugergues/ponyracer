import '@/assets/main.css';
import routerPlugin from '@/router.ts';

import { createApp } from 'vue';
import App from './App.vue';
import Alert from '@/components/Alert.vue';

createApp(App).component('Alert', Alert).use(routerPlugin).mount('#app');
