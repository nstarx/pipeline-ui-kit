<script setup lang="ts">
interface Props {
  href: string;
  label?: string;
}

defineProps<Props>();
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="external-link text-primary-500 no-underline hover:underline break-all inline-flex items-center gap-1"
  >
    <slot>{{ label || href }}</slot>
    <i class="pi pi-external-link text-xs"></i>
  </a>
</template>
