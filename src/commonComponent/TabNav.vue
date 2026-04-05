<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import TabMenu from 'primevue/tabmenu';

interface TabItem {
  label: string;
  icon?: string;
  tooltip?: string;
  disabled?: boolean;
}

interface Props {
  tabs: (string | TabItem)[];
  modelValue?: number;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
});

const emit = defineEmits<{
  'update:modelValue': [index: number];
  switch: [index: number];
}>();

const activeIndex = ref(props.modelValue);

watch(
  () => props.modelValue,
  (val) => {
    activeIndex.value = val;
  },
);

const normalizedTabs = computed(() =>
  props.tabs.map((tab) => (typeof tab === 'string' ? { label: tab } : tab)),
);

function onTabChange(event: { index: number }) {
  activeIndex.value = event.index;
  emit('update:modelValue', event.index);
  emit('switch', event.index);
}

</script>

<template>
  <TabMenu :model="normalizedTabs" :activeIndex="activeIndex" @tab-change="onTabChange" />
</template>
