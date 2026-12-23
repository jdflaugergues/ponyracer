<template>
  <h2>{{ raceModel.name }}</h2>
  <ul>
    <li v-for="pony in raceModel.ponies" :key="pony.id">{{ pony.name }}</li>
  </ul>
</template>

<script setup lang="ts">
import RaceModel from '@/models/RaceModel.ts';

interface Props {
  raceModel: RaceModel;
}

defineProps<Props>();
</script>
