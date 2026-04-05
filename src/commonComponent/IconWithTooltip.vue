<script setup lang="ts">
interface Props {
  icon: string;
  tooltip: string;
  iconColor?: string;
  size?: string;
}

withDefaults(defineProps<Props>(), {
  iconColor: 'var(--p-text-color)',
  size: '1rem',
});
</script>

<template>
  <i
    v-tooltip.top="tooltip"
    :class="icon"
    :style="{ color: iconColor, fontSize: size }"
  ></i>
</template>
