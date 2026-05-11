<template>
  <div class="progress-shell" :aria-label="`答题进度 ${current} / ${total}`">
    <div class="progress-meta">
      <span>MAG SCAN</span>
      <strong>{{ current }} / {{ total }}</strong>
    </div>
    <div class="progress-track">
      <span class="progress-fill" :style="{ width: `${percent}%` }"></span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  current: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
})

const percent = computed(() => Math.min(100, Math.round((props.current / props.total) * 100)))
</script>
