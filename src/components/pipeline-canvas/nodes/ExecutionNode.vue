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

const stateConfig = computed(() => {
  const map: Record<string, { icon: string; iconColor: string; bgColor: string }> = {
    NEW: { icon: 'pi pi-power-off', iconColor: 'text-blue-600', bgColor: 'bg-blue-50' },
    RUNNING: { icon: 'pi pi-spin pi-spinner', iconColor: 'text-green-600', bgColor: 'bg-green-50' },
    COMPLETE: { icon: 'pi pi-check-circle', iconColor: 'text-green-600', bgColor: 'bg-green-50' },
    CACHED: { icon: 'pi pi-cloud-download', iconColor: 'text-green-600', bgColor: 'bg-green-50' },
    FAILED: { icon: 'pi pi-times-circle', iconColor: 'text-red-600', bgColor: 'bg-red-50' },
    CANCELED: { icon: 'pi pi-ban', iconColor: 'text-gray-600', bgColor: 'bg-gray-200' },
    PENDING: { icon: 'pi pi-clock', iconColor: 'text-yellow-600', bgColor: 'bg-yellow-50' },
    SKIPPED: { icon: 'pi pi-minus-circle', iconColor: 'text-gray-500', bgColor: 'bg-gray-100' },
  };
  return props.data.state ? map[props.data.state] || null : null;
});
</script>

<template>
  <div :title="data.label" class="execution-node">
    <Handle type="target" :position="Position.Top" class="handle-dot" />
    <div class="node-body">
      <div class="node-icon-left">
        <i class="pi pi-list text-blue-600"></i>
      </div>
      <div class="node-label">
        <span class="truncate" :id="id">{{ data.label }}</span>
      </div>
      <div v-if="stateConfig" class="node-status" :class="stateConfig.bgColor">
        <i :class="[stateConfig.icon, stateConfig.iconColor]"></i>
      </div>
    </div>
    <Handle type="source" :position="Position.Bottom" class="handle-dot" />
  </div>
</template>

<style scoped>
.execution-node {
  cursor: pointer;
}
.node-body {
  display: flex;
  align-items: stretch;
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
.node-icon-left {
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
.node-status {
  width: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 0 0.5rem 0.5rem 0;
}
.handle-dot {
  width: 6px !important;
  height: 6px !important;
  background: #333 !important;
  border: none !important;
}
</style>
