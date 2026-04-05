<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue';

const error = ref<Error | null>(null);
const errorInfo = ref('');
const showDetails = ref(false);

onErrorCaptured((err: Error, instance, info) => {
  error.value = err;
  errorInfo.value = info;
  return false;
});

function reset() {
  error.value = null;
  errorInfo.value = '';
  showDetails.value = false;
}
</script>

<template>
  <div v-if="error" class="error-boundary p-4 border border-red-300 rounded-lg bg-red-50 dark:bg-red-900/20 dark:border-red-800">
    <div class="flex items-center gap-2 mb-2">
      <i class="pi pi-exclamation-triangle text-red-500 text-xl"></i>
      <h3 class="text-red-700 dark:text-red-400 font-semibold m-0">Something went wrong.</h3>
    </div>
    <button
      class="text-sm text-primary-500 underline cursor-pointer bg-transparent border-none p-0 mb-2"
      @click="showDetails = !showDetails"
    >
      {{ showDetails ? 'Hide' : 'Show' }} details
    </button>
    <div v-if="showDetails" class="mt-2 p-3 bg-surface-100 dark:bg-surface-800 rounded text-sm font-mono whitespace-pre-wrap overflow-auto max-h-64">
      <p class="font-bold text-red-600 dark:text-red-400">{{ error.message }}</p>
      <p class="text-surface-600 dark:text-surface-400 mt-2">{{ error.stack }}</p>
      <p v-if="errorInfo" class="text-surface-500 mt-2">Component info: {{ errorInfo }}</p>
    </div>
    <button
      class="mt-3 px-4 py-2 bg-primary-500 text-white rounded cursor-pointer border-none hover:bg-primary-600 transition-colors text-sm"
      @click="reset"
    >
      Try Again
    </button>
  </div>
  <slot v-else />
</template>
