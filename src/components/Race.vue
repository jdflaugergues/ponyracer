<template>
  <h2>{{ raceModel.name }}</h2>
  <p>{{ startInstant }}</p>
  <ul>
    <li v-for="pony in raceModel.ponies" :key="pony.id">
      {{ pony.name }}
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import RaceModel from '@/models/RaceModel.ts';
import { fromNow } from '@/utils/FromNow.ts';

interface Props {
  raceModel: RaceModel;
}

const props = defineProps<Props>();

const startInstant = computed(() => fromNow(props.raceModel.startInstant));
</script>
