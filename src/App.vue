<script setup lang="ts">
import { ref } from 'vue'

const currentView = ref<'components' | 'pipeline'>('pipeline')
</script>

<template>
  <div class="app-wrapper">
    <nav class="app-nav">
      <span class="nav-title">Pipeline UI Kit</span>
      <div class="nav-links">
        <button
          :class="['nav-btn', { active: currentView === 'pipeline' }]"
          @click="currentView = 'pipeline'"
        >
          Pipeline Canvas
        </button>
        <button
          :class="['nav-btn', { active: currentView === 'components' }]"
          @click="currentView = 'components'"
        >
          Components
        </button>
      </div>
    </nav>
    <div class="app-content">
      <Suspense>
        <component
          :is="currentView === 'pipeline' ? PipelineCanvasDemo : ComponentShowcase"
        />
      </Suspense>
    </div>
  </div>
</template>

<script lang="ts">
import PipelineCanvasDemo from './views/PipelineCanvasDemo.vue'
import ComponentShowcase from './views/ComponentShowcase.vue'

export default {
  components: { PipelineCanvasDemo, ComponentShowcase },
}
</script>

<style scoped>
.app-wrapper {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.app-nav {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 0 24px;
  height: 48px;
  background: #1f2937;
  color: white;
  flex-shrink: 0;
}
.nav-title {
  font-weight: 700;
  font-size: 1rem;
}
.nav-links {
  display: flex;
  gap: 4px;
}
.nav-btn {
  background: transparent;
  border: none;
  color: #9ca3af;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
}
.nav-btn:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
}
.nav-btn.active {
  color: white;
  background: rgba(255, 255, 255, 0.15);
}
.app-content {
  flex: 1;
  overflow: auto;
  min-height: 0;
}
</style>
