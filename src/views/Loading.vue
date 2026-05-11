<template>
  <section class="page loading-page">
    <div class="scanner-card">
      <div class="scanner-core" aria-hidden="true">
        <span></span>
        <i></i>
      </div>

      <p class="scanner-label">MAG-16 正在分析</p>
      <Transition name="loading-copy" mode="out-in">
        <h1 :key="currentMessage">{{ currentMessage }}</h1>
      </Transition>
      <div class="loading-track">
        <span :style="{ width: `${progress}%` }"></span>
      </div>
      <p class="scanner-tip">请保持马格信号稳定，结果即将生成。</p>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { totalQuestions } from '../data/questions'
import {
  STORAGE_KEYS,
  calculateResult,
  createMentalIndex,
  readStoredJson
} from '../utils/calculateResult'

const router = useRouter()
const messages = [
  '正在扫描你的精神状态……',
  '正在检测你的马格浓度……',
  '正在匹配你的互联网小马……',
  '系统提示：人格加载中，请勿拔马……'
]

const messageIndex = ref(0)
const progress = ref(12)
const currentMessage = computed(() => messages[messageIndex.value])

let messageTimer
let progressTimer
let routeTimer

onMounted(() => {
  const answers = readStoredJson(STORAGE_KEYS.answers, [])

  if (!Array.isArray(answers) || answers.length < totalQuestions) {
    router.replace('/test')
    return
  }

  const previousResult = readStoredJson(STORAGE_KEYS.result, null)
  const payload = {
    ...calculateResult(answers),
    energy: previousResult?.energy || createMentalIndex()
  }

  localStorage.setItem(STORAGE_KEYS.result, JSON.stringify(payload))

  messageTimer = window.setInterval(() => {
    messageIndex.value = (messageIndex.value + 1) % messages.length
  }, 520)

  progressTimer = window.setInterval(() => {
    progress.value = Math.min(100, progress.value + 18)
  }, 320)

  routeTimer = window.setTimeout(() => {
    router.replace('/result')
  }, 2200)
})

onBeforeUnmount(() => {
  window.clearInterval(messageTimer)
  window.clearInterval(progressTimer)
  window.clearTimeout(routeTimer)
})
</script>
