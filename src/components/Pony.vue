<template>
  <figure @click="ponySelected()">
    <img :src="ponyImageUrl" :alt="ponyModel.name" />
    <figcaption>{{ ponyModel.name }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import PonyModel from '@/models/PonyModel.ts';
import { computed, defineEmits } from 'vue';

interface Props {
  ponyModel: PonyModel;
}

const props = defineProps<Props>();
const emit = defineEmits<{ ponySelected: [ponyModel: PonyModel] }>();

const ponyImageUrl = computed(() => `/images/pony-${props.ponyModel.color.toLowerCase()}.gif`);

function ponySelected() {
  emit('ponySelected');
}
</script>

<style scoped>
figure {
  margin: 3px;
  padding: 3px;
  font-size: 12px;
}

img {
  height: 50px;
}
</style>
