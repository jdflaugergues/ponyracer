<template>
  <div v-if="error" class="alert alert-danger" role="alert" @click="error = false">
    An error occurred while loading.
    <button type="button" class="btn-close" aria-label="Close"></button>
  </div>
  <div v-for="race in races" :key="race.id">
    <Race :race-model="race" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import Race from '@/components/Race.vue';
import { useRaceService } from '@/composables/RaceService.ts';
import { onMounted } from 'vue';
import RaceModel from '@/models/RaceModel.ts';

const { list } = useRaceService();

const races = ref<Array<RaceModel>>([]);
const error = ref(false);

onMounted(async () => {
  try {
    races.value = await list('PENDING');
  } catch (err) {
    error.value = true;
  }
});
</script>
