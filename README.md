# Pipeline UI Kit

Standalone Vue 3 project with reusable UI components and an interactive pipeline DAG canvas, extracted from the Kubeflow Pipelines frontend and ported to Vue 3 + PrimeVue + VueFlow.

## Screenshots

### Pipeline DAG Canvas
![Pipeline Canvas](docs/screenshots/pipeline-canvas.png)

### Node Detail Panel
![Node Detail Panel](docs/screenshots/pipeline-node-detail.png)

### Component Showcase
![Component Showcase](docs/screenshots/component-showcase.png)

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 - use the nav bar to switch between **Pipeline Canvas** and **Components** views.

## What's Inside

### Pipeline DAG Canvas

Interactive directed acyclic graph visualization for ML/data pipelines, built with:

- **@vue-flow/core** - interactive canvas with pan, zoom, drag
- **@dagrejs/dagre** - automatic top-to-bottom graph layout
- **@vue-flow/minimap** - minimap overview
- **@vue-flow/background** - dot grid background

Three node types:

| Node | Description |
|------|-------------|
| **ExecutionNode** | Pipeline task/step with status icons (COMPLETE, RUNNING, FAILED, PENDING, etc.) |
| **ArtifactNode** | Data output node (datasets, models, metrics) with folder icon |
| **SubDagNode** | Sub-pipeline with dashed border and expand button |

#### Usage

```vue
<script setup>
import PipelineCanvas from '@/components/pipeline-canvas/PipelineCanvas.vue'

const pipeline = {
  tasks: [
    { id: 'load', label: 'Load Data', type: 'execution', state: 'COMPLETE' },
    { id: 'data', label: 'raw_data', type: 'artifact', dependsOn: ['load'] },
    { id: 'train', label: 'Train', type: 'execution', state: 'RUNNING', dependsOn: ['data'] },
  ],
}
</script>

<template>
  <div style="height: 600px">
    <PipelineCanvas :pipeline="pipeline" @node-click="onNodeClick" />
  </div>
</template>
```

### Generic UI Components

Located in `src/commonComponent/`:

- **BusyButton** - Button with loading spinner
- **CardTooltip** - Rich card tooltip on hover
- **ErrorBoundary** - Error catch with fallback UI
- **ExternalLink / AutoLink** - Smart link handling
- **HelpButton** - Help icon with tooltip
- **HrDivider** - PrimeVue Divider wrapper
- **IconWithTooltip** - Icon + tooltip
- **FormInput** - Labeled input/textarea with validation
- **TabNav** - Tab navigation (PrimeVue TabMenu)
- **Spacer** - Invisible spacing element
- **DropzoneArea** - File drag-and-drop

## Tech Stack

- Vue 3 (Composition API + TypeScript)
- PrimeVue v4 (Aura theme)
- VueFlow v1.42
- dagre v3
- Tailwind CSS v4
- Vite

## Project Structure

```
src/
  commonComponent/       # Generic reusable UI components
  components/
    pipeline-canvas/     # DAG canvas system
      nodes/             # Custom node components
      PipelineCanvas.vue # Main canvas component
      useGraphLayout.ts  # Dagre layout utility
      samplePipeline.ts  # XGBoost sample pipeline
  views/
    ComponentShowcase.vue    # All generic components demo
    PipelineCanvasDemo.vue   # Pipeline canvas demo with side panel
  App.vue              # Root with nav switching
  main.ts              # PrimeVue + Tooltip setup
```
