/// <reference types="vite/client" />

import Alert from '@/components/Alert.vue';

declare module 'vue' {
  interface GlobalComponents {
    Alert: typeof Alert;
  }
}
