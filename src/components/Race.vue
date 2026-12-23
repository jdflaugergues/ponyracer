<template>
  <h2>{{ raceModel.name }}</h2>
  <p>{{ startInstant }}</p>
  <div class="row">
    <div class="col" v-for="pony in raceModel.ponies" :key="pony.id">
      <Pony :pony-model="pony" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import RaceModel from '@/models/RaceModel.ts';
import { fromNow } from '@/utils/FromNow.ts';
import Pony from './Pony.vue';

interface Props {
  raceModel: RaceModel;
}

const props = defineProps<Props>();

const startInstant = computed(() => fromNow(props.raceModel.startInstant));
</script>
