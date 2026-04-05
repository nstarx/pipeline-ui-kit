<script setup lang="ts">
import Button from 'primevue/button';

interface Props {
  label: string;
  icon?: string;
  loading?: boolean;
  severity?: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';
  outlined?: boolean;
  disabled?: boolean;
  size?: 'small' | 'large';
}

withDefaults(defineProps<Props>(), {
  loading: false,
  outlined: false,
  disabled: false,
  severity: 'primary',
});

defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <Button
    :label="label"
    :icon="icon"
    :loading="loading"
    :disabled="disabled || loading"
    :severity="severity"
    :outlined="outlined"
    :size="size"
    @click="$emit('click', $event)"
  />
</template>
