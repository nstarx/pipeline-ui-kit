<script setup lang="ts">
import { computed } from 'vue';
import { Handle, Position } from '@vue-flow/core';

const props = defineProps<{
  id: string;
  data: {
    label: string;
    state?: string;
    expand?: (nodeKey: string) => void;
  };
}>();

const stateConfig = computed(() => {
  const map: Record<string, { icon: string; iconColor: string; bgColor: string }> = {
    NEW: { icon: 'pi pi-power-off', iconColor: 'text-blue-600', bgColor: 'bg-blue-50' },
    RUNNING: { icon: 'pi pi-spin pi-spinner', iconColor: 'text-green-600', bgColor: 'bg-green-50' },
    COMPLETE: { icon: 'pi pi-check-circle', iconColor: 'text-green-600', bgColor: 'bg-green-50' },
    FAILED: { icon: 'pi pi-times-circle', iconColor: 'text-red-600', bgColor: 'bg-red-50' },
    PENDING: { icon: 'pi pi-clock', iconColor: 'text-yellow-600', bgColor: 'bg-yellow-50' },
  };
  return props.data.state ? map[props.data.state] || null : null;
});

function handleExpand(event: MouseEvent) {
  event.stopPropagation();
  if (props.data.expand) {
    props.data.expand(props.id);
  }
}
</script>

<template>
  <div :title="data.label" class="subdag-node">
    <Handle type="target" :position="Position.Top" class="handle-dot" />
    <div class="subdag-container">
      <div class="subdag-inner">
        <div class="subdag-card">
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
        <!-- Shadow card behind -->
        <div class="subdag-shadow-card"></div>
      </div>
      <!-- Expand button -->
      <div class="expand-button" @click="handleExpand" title="Expand sub-pipeline">
        <i class="pi pi-expand text-gray-400 hover:text-blue-500" style="font-size: 0.75rem"></i>
      </div>
    </div>
    <Handle type="source" :position="Position.Bottom" class="handle-dot" />
  </div>
</template>

<style scoped>
.subdag-node {
  cursor: pointer;
}
.subdag-container {
  position: relative;
  width: 280px;
  height: 96px;
  border: 2px dashed #d1d5db;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.subdag-container:hover {
  border-color: #93c5fd;
}
.subdag-inner {
  position: relative;
  transition: transform 0.15s ease;
}
.subdag-inner:hover {
  transform: scale(1.03);
}
.subdag-card {
  display: flex;
  align-items: stretch;
  height: 56px;
  width: 240px;
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;
  z-index: 20;
}
.subdag-shadow-card {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 240px;
  height: 56px;
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  z-index: 10;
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
  padding: 0 12px;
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
  border-radius: 0 0.75rem 0.75rem 0;
}
.expand-button {
  position: absolute;
  right: -14px;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  background: white;
  border: 2px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 30;
  transition: all 0.15s ease;
}
.expand-button:hover {
  border-color: #3b82f6;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transform: translateY(-50%) scale(1.1);
}
.handle-dot {
  width: 6px !important;
  height: 6px !important;
  background: #333 !important;
  border: none !important;
}
</style>
