<script setup lang="ts">
import { computed } from 'vue';
import { Handle, Position } from '@vue-flow/core';

const props = defineProps<{
  id: string;
  data: {
    label: string;
    state?: string;
  };
}>();

const iconColor = computed(() => {
  return props.data.state === 'LIVE' ? 'text-yellow-600' : 'text-gray-400';
});
</script>

<template>
  <div :title="data.label" class="artifact-node">
    <Handle type="target" :position="Position.Top" class="handle-dot" />
    <div class="node-body">
      <div class="node-icon">
        <i class="pi pi-folder" :class="iconColor"></i>
      </div>
      <div class="node-label">
        <span class="truncate" :id="id">{{ data.label }}</span>
      </div>
    </div>
    <Handle type="source" :position="Position.Bottom" class="handle-dot" />
  </div>
</template>

<style scoped>
.artifact-node {
  cursor: pointer;
}
.node-body {
  display: flex;
  align-items: center;
  height: 48px;
  width: 240px;
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.15s ease;
}
.node-body:hover {
  transform: scale(1.03);
}
.node-icon {
  width: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.node-label {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  font-size: 0.875rem;
  min-width: 0;
}
.node-label .truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}
.handle-dot {
  width: 6px !important;
  height: 6px !important;
  background: #333 !important;
  border: none !important;
}
</style>
