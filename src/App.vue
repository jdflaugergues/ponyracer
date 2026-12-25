<template>
  <Navbar />
  <main class="container" style="margin-top: 70px">
    <RouterView v-slot="{ Component }">
      <Alert v-if="error" variant="danger" dismissible @dismissed="error = false"> An error occurred while loading. </Alert>
      <Suspense timeout="0">
        <component :is="Component" />
        <template #fallback>
          <div role="status">Loading.</div>
        </template>
      </Suspense>
    </RouterView>
  </main>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue';
import { ref, onErrorCaptured } from 'vue';

const error = ref(false);

onErrorCaptured(() => {
  error.value = true;
  return false;
});
</script>

<style></style>
