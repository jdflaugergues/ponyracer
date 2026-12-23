<template>
  <div v-for="race in races" :key="race.name">
    <h2>{{ race.name }}</h2>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import RaceModel from '@/models/RaceModel.ts';

const races = ref<Array<RaceModel>>([{ name: 'Lyon' }, { name: 'London' }]);
</script>
