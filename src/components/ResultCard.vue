<template>
  <section class="result-poster" :style="{ '--energy': `${payload.energy}%` }">
    <div class="poster-border" aria-hidden="true"></div>

    <div class="poster-header">
      <span>MAG-16 PERSONALITY REPORT</span>
      <strong>{{ payload.code }}</strong>
    </div>

    <div class="result-hero">
      <p>你的马格</p>
      <h1>{{ payload.result.name }}</h1>
      <div class="code-plate">{{ payload.code }}</div>
    </div>

    <HorsePortrait
      :code="payload.code"
      :name="payload.result.name"
      :caption="payload.result.portraitCaption || `${payload.result.name}的马格画像。`"
    />

    <div class="tag-list" aria-label="人格标签">
      <span v-for="tag in payload.result.tags" :key="tag"># {{ tag }}</span>
    </div>

    <div class="result-description">
      <p v-for="block in descriptionBlocks" :key="block">{{ block }}</p>
    </div>
    <p class="result-summary">{{ payload.result.summary }}</p>

    <div class="energy-row">
      <div class="energy-copy">
        <span>今日精神状态指数</span>
        <strong>{{ payload.energy }}%</strong>
      </div>
      <div class="energy-ring">
        <span>{{ payload.energy }}</span>
      </div>
    </div>

    <div class="dimension-compose">
      <span v-for="item in payload.dimensions" :key="item.id">
        <strong>{{ item.winnerCode }}</strong>
        {{ item.winnerTitle }}
      </span>
    </div>

    <div class="score-list">
      <div v-for="item in payload.dimensions" :key="`${item.id}-bar`" class="score-item">
        <div class="score-head">
          <span>{{ item.leftCode }} {{ item.leftScore }}</span>
          <strong>{{ item.winnerDesc }}</strong>
          <span>{{ item.rightScore }} {{ item.rightCode }}</span>
        </div>
        <div class="score-track">
          <span class="score-fill" :style="{ width: `${item.leftPercent}%` }"></span>
          <i :style="{ left: `${item.leftPercent}%` }"></i>
        </div>
        <div class="score-foot">
          <span>{{ item.leftTitle }}</span>
          <span>{{ item.rightTitle }}</span>
        </div>
      </div>
    </div>

    <div class="poster-footer">
      <span>测测你是哪匹精神状态小马</span>
      <strong>MAG-16</strong>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import HorsePortrait from './HorsePortrait.vue'

const props = defineProps({
  payload: {
    type: Object,
    required: true
  }
})

const descriptionBlocks = computed(() => {
  const description = props.payload.result.description
  return Array.isArray(description) ? description : [description]
})
</script>
