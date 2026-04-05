<script setup lang="ts">
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';

interface Props {
  modelValue?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  helpText?: string;
  multiline?: boolean;
  rows?: number;
  maxWidth?: string;
  fluid?: boolean;
}

withDefaults(defineProps<Props>(), {
  modelValue: '',
  disabled: false,
  invalid: false,
  multiline: false,
  rows: 3,
  maxWidth: '600px',
  fluid: true,
});

defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<template>
  <div class="form-input-wrapper" :style="{ maxWidth }">
    <label v-if="label" class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
      {{ label }}
    </label>
    <Textarea
      v-if="multiline"
      :model-value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :invalid="invalid"
      :rows="rows"
      :fluid="fluid"
      autocomplete="off"
      spellcheck="false"
      @update:model-value="$emit('update:modelValue', $event)"
    />
    <InputText
      v-else
      :model-value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :invalid="invalid"
      :fluid="fluid"
      autocomplete="off"
      spellcheck="false"
      @update:model-value="$emit('update:modelValue', $event)"
    />
    <small v-if="helpText" class="block mt-1 text-surface-500 dark:text-surface-400">{{ helpText }}</small>
  </div>
</template>
