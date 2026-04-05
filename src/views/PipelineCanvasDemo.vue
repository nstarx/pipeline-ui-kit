<script setup lang="ts">
import { ref } from 'vue';
import PipelineCanvas from '@/components/pipeline-canvas/PipelineCanvas.vue';
import { xgboostPipeline } from '@/components/pipeline-canvas/samplePipeline';
import type { Node } from '@vue-flow/core';

const selectedNode = ref<Node | null>(null);

function onNodeClick(node: Node) {
  selectedNode.value = node;
}
</script>

<template>
  <div class="pipeline-demo" data-testid="pipeline-demo">
    <div class="demo-header">
      <h1 class="text-2xl font-bold text-surface-900 dark:text-surface-100 m-0">
        Pipeline DAG Canvas
      </h1>
      <p class="text-surface-600 dark:text-surface-400 mt-1 mb-0 text-sm">
        XGBoost Training Pipeline — interactive DAG visualization
      </p>
    </div>

    <div class="demo-content">
      <div class="canvas-area">
        <PipelineCanvas :pipeline="xgboostPipeline" @node-click="onNodeClick" />
      </div>

      <!-- Side panel for selected node info -->
      <div v-if="selectedNode" class="info-panel">
        <div class="panel-header">
          <h3 class="text-base font-semibold m-0">Node Details</h3>
          <button class="close-btn" @click="selectedNode = null">
            <i class="pi pi-times"></i>
          </button>
        </div>
        <div class="panel-body">
          <div class="detail-row">
            <span class="detail-label">Name</span>
            <span class="detail-value">{{ selectedNode.data?.label }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">ID</span>
            <span class="detail-value font-mono text-xs">{{ selectedNode.id }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Type</span>
            <span class="detail-value">
              <span
                class="type-badge"
                :class="{
                  'badge-exec': selectedNode.type === 'executionNode',
                  'badge-artifact': selectedNode.type === 'artifactNode',
                  'badge-subdag': selectedNode.type === 'subDagNode',
                }"
              >
                {{ selectedNode.type === 'executionNode' ? 'Execution' : selectedNode.type === 'artifactNode' ? 'Artifact' : 'Sub-DAG' }}
              </span>
            </span>
          </div>
          <div v-if="selectedNode.data?.state" class="detail-row">
            <span class="detail-label">State</span>
            <span class="detail-value">
              <span
                class="state-badge"
                :class="{
                  'state-complete': selectedNode.data.state === 'COMPLETE',
                  'state-running': selectedNode.data.state === 'RUNNING',
                  'state-failed': selectedNode.data.state === 'FAILED',
                  'state-pending': selectedNode.data.state === 'PENDING',
                  'state-live': selectedNode.data.state === 'LIVE',
                }"
              >
                {{ selectedNode.data.state }}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Legend -->
    <div class="demo-legend">
      <div class="legend-item">
        <div class="legend-swatch bg-white border border-gray-300 rounded"></div>
        <span>Execution</span>
      </div>
      <div class="legend-item">
        <div class="legend-swatch bg-white border border-gray-300 rounded flex items-center justify-center">
          <i class="pi pi-folder text-yellow-600" style="font-size:0.6rem"></i>
        </div>
        <span>Artifact</span>
      </div>
      <div class="legend-item">
        <div class="legend-swatch border-2 border-dashed border-gray-300 rounded"></div>
        <span>Sub-DAG</span>
      </div>
      <div class="legend-sep"></div>
      <div class="legend-item">
        <div class="legend-dot bg-green-500"></div>
        <span>Complete</span>
      </div>
      <div class="legend-item">
        <div class="legend-dot bg-green-500 animate-pulse"></div>
        <span>Running</span>
      </div>
      <div class="legend-item">
        <div class="legend-dot bg-yellow-500"></div>
        <span>Pending</span>
      </div>
      <div class="legend-item">
        <div class="legend-dot bg-gray-400"></div>
        <span>Not Started</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pipeline-demo {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f3f4f6;
}
.demo-header {
  padding: 16px 24px;
  background: white;
  border-bottom: 1px solid #e5e7eb;
}
.demo-content {
  flex: 1;
  display: flex;
  min-height: 0;
  position: relative;
}
.canvas-area {
  flex: 1;
  min-width: 0;
}
.info-panel {
  width: 280px;
  background: white;
  border-left: 1px solid #e5e7eb;
  overflow-y: auto;
}
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #e5e7eb;
}
.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  padding: 4px;
  border-radius: 4px;
}
.close-btn:hover {
  background: #f3f4f6;
  color: #1f2937;
}
.panel-body {
  padding: 16px;
}
.detail-row {
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
}
.detail-label {
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 2px;
}
.detail-value {
  font-size: 0.875rem;
  color: #1f2937;
}
.type-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}
.badge-exec { background: #dbeafe; color: #1e40af; }
.badge-artifact { background: #fef3c7; color: #92400e; }
.badge-subdag { background: #f3e8ff; color: #6b21a8; }
.state-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
}
.state-complete { background: #d1fae5; color: #065f46; }
.state-running { background: #d1fae5; color: #065f46; }
.state-failed { background: #fee2e2; color: #991b1b; }
.state-pending { background: #fef3c7; color: #92400e; }
.state-live { background: #fef3c7; color: #92400e; }
.demo-legend {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 24px;
  background: white;
  border-top: 1px solid #e5e7eb;
  font-size: 0.75rem;
  color: #6b7280;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}
.legend-swatch {
  width: 20px;
  height: 14px;
}
.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.legend-sep {
  width: 1px;
  height: 16px;
  background: #d1d5db;
}
</style>
