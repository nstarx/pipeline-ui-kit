<script setup lang="ts">
import { ref, onMounted, markRaw } from 'vue';
import { VueFlow } from '@vue-flow/core';
import { Background } from '@vue-flow/background';
import { MiniMap } from '@vue-flow/minimap';
import '@vue-flow/core/dist/style.css';
import '@vue-flow/core/dist/theme-default.css';
import '@vue-flow/minimap/dist/style.css';
import ExecutionNode from './nodes/ExecutionNode.vue';
import ArtifactNode from './nodes/ArtifactNode.vue';
import SubDagNode from './nodes/SubDagNode.vue';
import { buildPipelineGraph } from './useGraphLayout';
import type { PipelineDefinition } from './useGraphLayout';
import type { Node, Edge } from '@vue-flow/core';

const props = defineProps<{
  pipeline: PipelineDefinition;
  layers?: string[];
}>();

const emit = defineEmits<{
  'node-click': [node: Node];
  'layers-update': [layers: string[]];
}>();

const nodes = ref<Node[]>([]);
const edges = ref<Edge[]>([]);

const nodeTypes = {
  executionNode: markRaw(ExecutionNode),
  artifactNode: markRaw(ArtifactNode),
  subDagNode: markRaw(SubDagNode),
};

onMounted(() => {
  const graph = buildPipelineGraph(props.pipeline);
  nodes.value = graph.nodes;
  edges.value = graph.edges;
});

function onNodeClick(event: { node: Node }) {
  emit('node-click', event.node);
}

const currentLayers = ref<string[]>(props.layers || ['root']);

function navigateToLayer(index: number) {
  currentLayers.value = currentLayers.value.slice(0, index + 1);
  emit('layers-update', currentLayers.value);
}
</script>

<template>
  <div class="pipeline-canvas-wrapper">
    <!-- Breadcrumb layers -->
    <div v-if="currentLayers.length > 1" class="layer-breadcrumbs">
      <span
        v-for="(layer, idx) in currentLayers"
        :key="idx"
        class="breadcrumb-item"
        :class="{ active: idx === currentLayers.length - 1 }"
        @click="navigateToLayer(idx)"
      >
        {{ layer }}
        <i v-if="idx < currentLayers.length - 1" class="pi pi-chevron-right breadcrumb-sep"></i>
      </span>
    </div>

    <!-- Canvas -->
    <div class="canvas-container" data-testid="pipeline-canvas">
      <VueFlow
        :nodes="nodes"
        :edges="edges"
        :node-types="nodeTypes"
        :fit-view-on-init="true"
        :snap-to-grid="true"
        :default-edge-options="{ type: 'smoothstep' }"
        @node-click="onNodeClick"
      >
        <Background />
        <MiniMap />
      </VueFlow>
    </div>
  </div>
</template>

<style scoped>
.pipeline-canvas-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
}
.layer-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  background: #f8f9fa;
  border-bottom: 1px solid #e5e7eb;
  font-size: 0.875rem;
}
.breadcrumb-item {
  cursor: pointer;
  color: #6b7280;
  display: flex;
  align-items: center;
  gap: 4px;
}
.breadcrumb-item.active {
  color: #1f2937;
  font-weight: 600;
  cursor: default;
}
.breadcrumb-item:not(.active):hover {
  color: #3b82f6;
}
.breadcrumb-sep {
  font-size: 0.625rem;
  color: #d1d5db;
}
.canvas-container {
  flex: 1;
  min-height: 0;
}
</style>
