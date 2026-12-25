<template>
  <Navbar />
  <main class="container" style="margin-top: 70px">
    <h1>Ponyracer</h1>
    <Alert v-if="error" variant="danger" @dismissed="error = false" dismissible>An error occurred while loading.</Alert>
    <Suspense>
      <Races />
      <template #fallback>
        <div role="status">Loading.</div>
      </template>
    </Suspense>
  </main>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue';
import Races from '@/pages/Races.vue';
import { ref, onErrorCaptured } from 'vue';

const error = ref(false);

onErrorCaptured(() => {
  error.value = true;
  return false;
});
</script>

<style></style>
