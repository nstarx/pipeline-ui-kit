<script setup lang="ts">
import Divider from 'primevue/divider';

interface Props {
  layout?: 'horizontal' | 'vertical';
  type?: 'solid' | 'dashed' | 'dotted';
  align?: 'left' | 'center' | 'right' | 'top' | 'bottom';
}

withDefaults(defineProps<Props>(), {
  layout: 'horizontal',
  type: 'solid',
  align: 'center',
});
</script>

<template>
  <Divider :layout="layout" :type="type" :align="align">
    <slot />
  </Divider>
</template>
