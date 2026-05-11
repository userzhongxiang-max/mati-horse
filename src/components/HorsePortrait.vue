<template>
  <figure class="horse-portrait-card">
    <div class="horse-image-frame">
      <img
        v-if="imageSrc"
        class="horse-portrait-image"
        :src="imageSrc"
        :alt="`${name}画像`"
        loading="eager"
        decoding="async"
      />
      <div v-else class="horse-portrait-fallback" role="img" :aria-label="`${name}画像`">
        <span>{{ code }}</span>
        <strong>{{ name }}</strong>
      </div>
      <span class="horse-image-badge">{{ code }}</span>
    </div>

    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<script setup>
import { computed } from 'vue'
import { getPortraitImageSrc } from '../utils/portraitImages'

const props = defineProps({
  code: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  caption: {
    type: String,
    required: true
  }
})

const imageSrc = computed(() => getPortraitImageSrc(props.code, props.name))
</script>
