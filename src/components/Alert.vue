<template>
  <div class="alert" role="alert" :class="alertClasses">
    <slot />
    <button v-if="dismissible" type="button" class="btn-close" aria-label="Close" @click="dismiss()" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  dismissible?: boolean;
  variant: 'success' | 'danger' | 'warning';
}

interface Emits {
  dismissed: [];
}

const props = defineProps<Props>();
const emits = defineEmits<Emits>();

const alertClasses = computed(() => [`alert-${props.variant}`, { 'alert-dismissible': props.dismissible }]);

function dismiss() {
  emits('dismissed');
}
</script>
