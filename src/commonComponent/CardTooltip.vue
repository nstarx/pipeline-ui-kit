<script setup lang="ts">
import { ref } from 'vue';
import Card from 'primevue/card';

interface Props {
  helpText?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

withDefaults(defineProps<Props>(), {
  position: 'top',
});

const visible = ref(false);
let hideTimeout: ReturnType<typeof setTimeout> | null = null;

function show() {
  if (hideTimeout) clearTimeout(hideTimeout);
  visible.value = true;
}

function hide() {
  hideTimeout = setTimeout(() => {
    visible.value = false;
  }, 400);
}

function onTooltipEnter() {
  if (hideTimeout) clearTimeout(hideTimeout);
}

function onTooltipLeave() {
  hide();
}
</script>

<template>
  <div class="card-tooltip-wrapper inline-block relative" @mouseenter="show" @mouseleave="hide">
    <slot />
    <Transition name="fade">
      <div
        v-if="visible && helpText"
        class="card-tooltip-popup absolute z-50"
        :class="{
          'bottom-full left-1/2 -translate-x-1/2 mb-2': position === 'top',
          'top-full left-1/2 -translate-x-1/2 mt-2': position === 'bottom',
          'right-full top-1/2 -translate-y-1/2 mr-2': position === 'left',
          'left-full top-1/2 -translate-y-1/2 ml-2': position === 'right',
        }"
        @mouseenter="onTooltipEnter"
        @mouseleave="onTooltipLeave"
      >
        <Card class="shadow-md min-w-48 max-w-80">
          <template #content>
            <p class="text-sm text-surface-600 dark:text-surface-300 m-0">{{ helpText }}</p>
          </template>
        </Card>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
