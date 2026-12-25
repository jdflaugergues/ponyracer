<template>
  <div v-for="race in races" :key="race.id">
    <Race :race-model="race" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import Race from '@/components/Race.vue';
import { useRaceService } from '@/composables/RaceService.ts';
import RaceModel from '@/models/RaceModel.ts';

const { list } = useRaceService();

const races = ref<Array<RaceModel>>([]);

races.value = await list('PENDING');
</script>
