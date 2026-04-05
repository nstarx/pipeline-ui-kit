<script setup lang="ts">
interface Props {
  orientation?: 'horizontal' | 'vertical';
  size?: number | string;
}

withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
  size: 10,
});
</script>

<template>
  <div
    :style="{
      display: orientation === 'horizontal' ? 'inline-block' : 'block',
      width: orientation === 'horizontal' ? (typeof size === 'number' ? size + 'px' : size) : undefined,
      height: orientation === 'vertical' ? (typeof size === 'number' ? size + 'px' : size) : undefined,
      flexShrink: 0,
    }"
    aria-hidden="true"
  />
</template>
