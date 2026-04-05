<script setup lang="ts">
import CardTooltip from './CardTooltip.vue';
import Button from 'primevue/button';

interface Props {
  helpText?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

withDefaults(defineProps<Props>(), {
  position: 'top',
});
</script>

<template>
  <CardTooltip :help-text="helpText" :position="position">
    <Button
      icon="pi pi-question-circle"
      severity="secondary"
      text
      rounded
      size="small"
      class="help-button"
      :aria-label="helpText || 'Help'"
    />
  </CardTooltip>
</template>

<style scoped>
.help-button {
  width: 2rem;
  height: 2rem;
}
</style>
