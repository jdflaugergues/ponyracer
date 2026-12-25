/// <reference types="vite/client" />

import { RouterLink, RouterView } from 'vue-router';
import Alert from '@/components/Alert.vue';

declare module 'vue' {
  interface GlobalComponents {
    Alert: typeof Alert;
    RouterLink: typeof RouterLink;
    RouterView: typeof RouterView;
  }
  interface AllowedComponentProps {
    id?: string;
  }
}
