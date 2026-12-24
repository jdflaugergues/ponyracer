<template>
  <Alert v-if="error" variant="danger" @dismissed="error = false" dismissible> An error occurred while loading. </Alert>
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
