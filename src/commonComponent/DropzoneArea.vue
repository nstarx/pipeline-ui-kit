<script setup lang="ts">
import { ref } from 'vue';
import FileUpload from 'primevue/fileupload';

interface Props {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  maxFileSize?: number;
  label?: string;
}

withDefaults(defineProps<Props>(), {
  multiple: false,
  disabled: false,
  maxFileSize: 10000000,
  label: 'Drag and drop files here or click to browse',
});

const emit = defineEmits<{
  select: [files: File[]];
  error: [event: any];
}>();

const dragOver = ref(false);

function onSelect(event: any) {
  const files = event.files || [];
  emit('select', files);
}

function onError(event: any) {
  emit('error', event);
}
</script>

<template>
  <div
    class="dropzone-area border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer"
    :class="{
      'border-primary-500 bg-primary-50 dark:bg-primary-900/10': dragOver,
      'border-surface-300 dark:border-surface-600 hover:border-primary-400': !dragOver,
      'opacity-50 pointer-events-none': disabled,
    }"
    @dragenter="dragOver = true"
    @dragleave="dragOver = false"
    @drop="dragOver = false"
  >
    <FileUpload
      mode="basic"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      :max-file-size="maxFileSize"
      :auto="true"
      choose-label="Choose"
      custom-upload
      @select="onSelect"
      @error="onError"
    />
    <slot>
      <div class="mt-2">
        <i class="pi pi-cloud-upload text-3xl text-surface-400 dark:text-surface-500 mb-2"></i>
        <p class="text-surface-600 dark:text-surface-400 text-sm m-0">{{ label }}</p>
      </div>
    </slot>
  </div>
</template>
