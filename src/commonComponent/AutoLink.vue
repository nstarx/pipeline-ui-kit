<script setup lang="ts">
import { computed } from 'vue';
import ExternalLink from './ExternalLink.vue';

interface Props {
  href: string;
  label?: string;
}

const props = defineProps<Props>();

const isInternal = computed(() => props.href.startsWith('#'));
</script>

<template>
  <a v-if="isInternal" :href="href" class="text-primary-500 no-underline hover:underline">
    <slot>{{ label || href }}</slot>
  </a>
  <ExternalLink v-else :href="href">
    <slot>{{ label || href }}</slot>
  </ExternalLink>
</template>
