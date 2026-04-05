<script setup lang="ts">
import { ref } from 'vue';
import BusyButton from '@/commonComponent/BusyButton.vue';
import CardTooltip from '@/commonComponent/CardTooltip.vue';
import ErrorBoundary from '@/commonComponent/ErrorBoundary.vue';
import ExternalLink from '@/commonComponent/ExternalLink.vue';
import AutoLink from '@/commonComponent/AutoLink.vue';
import HelpButton from '@/commonComponent/HelpButton.vue';
import HrDivider from '@/commonComponent/HrDivider.vue';
import IconWithTooltip from '@/commonComponent/IconWithTooltip.vue';
import FormInput from '@/commonComponent/FormInput.vue';
import TabNav from '@/commonComponent/TabNav.vue';
import Spacer from '@/commonComponent/Spacer.vue';
import DropzoneArea from '@/commonComponent/DropzoneArea.vue';

// BusyButton state
const isLoading = ref(false);
function simulateLoad() {
  isLoading.value = true;
  setTimeout(() => {
    isLoading.value = false;
  }, 2000);
}

// FormInput state
const inputValue = ref('');
const textareaValue = ref('');

// TabNav state
const activeTab = ref(0);
const tabs = ['Overview', 'Details', 'Settings'];

// DropzoneArea state
const uploadedFiles = ref<string[]>([]);
function onFilesSelected(files: File[]) {
  uploadedFiles.value = files.map((f) => f.name);
}
</script>

<template>
  <div class="p-6 max-w-5xl mx-auto" data-testid="component-showcase">
    <h1 class="text-3xl font-bold mb-2 text-surface-900 dark:text-surface-100">Generic UI Components</h1>
    <p class="text-surface-600 dark:text-surface-400 mb-6">
      Reusable components extracted for cross-project compatibility.
    </p>

    <!-- BusyButton -->
    <section class="mb-8" data-testid="section-busy-button">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">BusyButton</h2>
      <div class="flex flex-wrap items-center gap-3">
        <BusyButton label="Submit" icon="pi pi-check" @click="simulateLoad" :loading="isLoading" />
        <BusyButton label="Loading..." :loading="true" />
        <BusyButton label="Outlined" outlined severity="secondary" />
        <BusyButton label="Disabled" disabled />
        <BusyButton label="Success" severity="success" icon="pi pi-check-circle" />
        <BusyButton label="Danger" severity="danger" icon="pi pi-trash" />
        <BusyButton label="Small" size="small" />
      </div>
    </section>

    <HrDivider />

    <!-- CardTooltip -->
    <section class="mb-8" data-testid="section-card-tooltip">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">CardTooltip</h2>
      <div class="flex items-center gap-6">
        <CardTooltip help-text="This is a card tooltip with rich content that appears on hover." position="top">
          <span class="px-3 py-2 bg-primary-100 dark:bg-primary-900/30 rounded cursor-pointer text-primary-700 dark:text-primary-300">
            Hover me (top)
          </span>
        </CardTooltip>
        <CardTooltip help-text="Tooltip positioned to the right side." position="right">
          <span class="px-3 py-2 bg-primary-100 dark:bg-primary-900/30 rounded cursor-pointer text-primary-700 dark:text-primary-300">
            Hover me (right)
          </span>
        </CardTooltip>
        <CardTooltip help-text="Bottom positioned tooltip." position="bottom">
          <span class="px-3 py-2 bg-primary-100 dark:bg-primary-900/30 rounded cursor-pointer text-primary-700 dark:text-primary-300">
            Hover me (bottom)
          </span>
        </CardTooltip>
      </div>
    </section>

    <HrDivider />

    <!-- ErrorBoundary -->
    <section class="mb-8" data-testid="section-error-boundary">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">ErrorBoundary</h2>
      <ErrorBoundary>
        <div class="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded">
          <i class="pi pi-check-circle text-green-500 mr-2"></i>
          This content is wrapped in an ErrorBoundary. If it throws, a fallback UI appears.
        </div>
      </ErrorBoundary>
    </section>

    <HrDivider />

    <!-- ExternalLink & AutoLink -->
    <section class="mb-8" data-testid="section-links">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">ExternalLink & AutoLink</h2>
      <div class="flex flex-col gap-2">
        <div>
          <ExternalLink href="https://primevue.org" label="PrimeVue Documentation" />
        </div>
        <div>
          <ExternalLink href="https://vuejs.org">Vue.js Official Site</ExternalLink>
        </div>
        <div>
          <AutoLink href="#section-links">Internal anchor link</AutoLink>
          <Spacer :size="16" />
          <AutoLink href="https://tailwindcss.com">External auto-detected link</AutoLink>
        </div>
      </div>
    </section>

    <HrDivider />

    <!-- HelpButton -->
    <section class="mb-8" data-testid="section-help-button">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">HelpButton</h2>
      <div class="flex items-center gap-4">
        <span class="text-surface-700 dark:text-surface-300">Pipeline Name</span>
        <HelpButton help-text="Enter a unique name for your pipeline. This will be used as an identifier across the system." />
        <Spacer :size="24" />
        <span class="text-surface-700 dark:text-surface-300">Configuration</span>
        <HelpButton help-text="Configure the pipeline parameters including input sources, transformations, and output destinations." position="right" />
      </div>
    </section>

    <HrDivider />

    <!-- HrDivider -->
    <section class="mb-8" data-testid="section-divider">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">HrDivider</h2>
      <HrDivider />
      <HrDivider type="dashed" />
      <HrDivider type="dotted" />
      <HrDivider align="left">
        <span class="text-sm text-surface-500">Section Label</span>
      </HrDivider>
      <div class="flex items-center h-16">
        <span>Left</span>
        <HrDivider layout="vertical" />
        <span>Center</span>
        <HrDivider layout="vertical" />
        <span>Right</span>
      </div>
    </section>

    <HrDivider />

    <!-- IconWithTooltip -->
    <section class="mb-8" data-testid="section-icon-tooltip">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">IconWithTooltip</h2>
      <div class="flex items-center gap-6">
        <IconWithTooltip icon="pi pi-check-circle" tooltip="Success status" icon-color="var(--p-green-500)" size="1.5rem" />
        <IconWithTooltip icon="pi pi-exclamation-triangle" tooltip="Warning: check configuration" icon-color="var(--p-orange-500)" size="1.5rem" />
        <IconWithTooltip icon="pi pi-times-circle" tooltip="Error occurred" icon-color="var(--p-red-500)" size="1.5rem" />
        <IconWithTooltip icon="pi pi-info-circle" tooltip="Information available" icon-color="var(--p-blue-500)" size="1.5rem" />
        <IconWithTooltip icon="pi pi-cog" tooltip="Settings" size="1.5rem" />
      </div>
    </section>

    <HrDivider />

    <!-- FormInput -->
    <section class="mb-8" data-testid="section-form-input">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">FormInput</h2>
      <div class="flex flex-col gap-4 max-w-lg">
        <FormInput v-model="inputValue" label="Pipeline Name" placeholder="Enter pipeline name..." help-text="Must be unique within the project" />
        <FormInput label="Disabled Input" placeholder="Cannot edit" disabled />
        <FormInput label="Invalid Input" placeholder="This field has an error" invalid />
        <FormInput v-model="textareaValue" label="Description" placeholder="Enter description..." multiline :rows="4" help-text="Supports multiline text" />
      </div>
      <p v-if="inputValue" class="mt-2 text-sm text-surface-500">Current value: {{ inputValue }}</p>
    </section>

    <HrDivider />

    <!-- TabNav -->
    <section class="mb-8" data-testid="section-tab-nav">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">TabNav</h2>
      <TabNav v-model="activeTab" :tabs="tabs" />
      <div class="p-4 border border-surface-200 dark:border-surface-700 rounded-b">
        <div v-if="activeTab === 0">
          <p class="text-surface-700 dark:text-surface-300">Overview content panel. This is the first tab.</p>
        </div>
        <div v-else-if="activeTab === 1">
          <p class="text-surface-700 dark:text-surface-300">Details content panel. This is the second tab.</p>
        </div>
        <div v-else>
          <p class="text-surface-700 dark:text-surface-300">Settings content panel. This is the third tab.</p>
        </div>
      </div>
    </section>

    <HrDivider />

    <!-- Spacer -->
    <section class="mb-8" data-testid="section-spacer">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">Spacer</h2>
      <div class="flex items-center border border-dashed border-surface-300 dark:border-surface-600 p-2 rounded">
        <span class="bg-primary-100 dark:bg-primary-900/30 px-2 py-1 rounded text-sm">Item A</span>
        <Spacer :size="10" />
        <span class="bg-primary-100 dark:bg-primary-900/30 px-2 py-1 rounded text-sm">10px gap</span>
        <Spacer :size="30" />
        <span class="bg-primary-100 dark:bg-primary-900/30 px-2 py-1 rounded text-sm">30px gap</span>
        <Spacer :size="60" />
        <span class="bg-primary-100 dark:bg-primary-900/30 px-2 py-1 rounded text-sm">60px gap</span>
      </div>
      <Spacer orientation="vertical" :size="16" />
      <div class="border border-dashed border-surface-300 dark:border-surface-600 p-2 rounded inline-flex flex-col">
        <span class="bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded text-sm">Top</span>
        <Spacer orientation="vertical" :size="20" />
        <span class="bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded text-sm">20px vertical gap</span>
        <Spacer orientation="vertical" :size="40" />
        <span class="bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded text-sm">40px vertical gap</span>
      </div>
    </section>

    <HrDivider />

    <!-- DropzoneArea -->
    <section class="mb-8" data-testid="section-dropzone">
      <h2 class="text-xl font-semibold mb-3 text-surface-800 dark:text-surface-200">DropzoneArea</h2>
      <DropzoneArea accept=".yaml,.yml,.json" @select="onFilesSelected" />
      <div v-if="uploadedFiles.length" class="mt-3">
        <p class="text-sm text-surface-600 dark:text-surface-400">Selected files:</p>
        <ul class="list-disc pl-5 text-sm">
          <li v-for="file in uploadedFiles" :key="file">{{ file }}</li>
        </ul>
      </div>
    </section>
  </div>
</template>
