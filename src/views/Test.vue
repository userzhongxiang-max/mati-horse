<template>
  <section class="page test-page">
    <header class="test-header">
      <ProgressBar :current="currentIndex + 1" :total="totalQuestions" />
    </header>

    <Transition :name="transitionName" mode="out-in">
      <article :key="currentQuestion.id" class="question-card">
        <p class="question-index">Question {{ String(currentQuestion.id).padStart(2, '0') }}</p>
        <h1>{{ currentQuestion.title }}</h1>

        <div class="option-list">
          <button
            v-for="(option, index) in currentQuestion.options"
            :key="option.text"
            class="option-card"
            :class="{ selected: answers[currentIndex] === index }"
            type="button"
            @click="selectOption(index)"
          >
            <span>{{ optionLabels[index] }}</span>
            <strong>{{ option.text }}</strong>
          </button>
        </div>

        <div class="test-actions">
          <button
            class="secondary-button"
            type="button"
            :disabled="currentIndex === 0"
            @click="goPrev"
          >
            上一题
          </button>
          <button
            class="primary-button compact"
            type="button"
            :disabled="!hasCurrentAnswer"
            @click="goNext"
          >
            {{ isLastQuestion ? '查看结果' : '下一题' }}
          </button>
        </div>
      </article>
    </Transition>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import ProgressBar from '../components/ProgressBar.vue'
import { questions, totalQuestions } from '../data/questions'
import { STORAGE_KEYS, readStoredJson } from '../utils/calculateResult'

const router = useRouter()
const optionLabels = ['A', 'B', 'C', 'D']
const storedAnswers = readStoredJson(STORAGE_KEYS.answers, [])
const storedIndex = Number(localStorage.getItem(STORAGE_KEYS.currentIndex) || storedAnswers.length || 0)

const answers = ref(Array.isArray(storedAnswers) ? storedAnswers : [])
const currentIndex = ref(Math.min(Math.max(storedIndex, 0), totalQuestions - 1))
const transitionName = ref('question-next')

const currentQuestion = computed(() => questions[currentIndex.value])
const hasCurrentAnswer = computed(() => Number.isInteger(answers.value[currentIndex.value]))
const isLastQuestion = computed(() => currentIndex.value >= totalQuestions - 1)

watch(
  answers,
  (value) => {
    localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify(value))
  },
  { deep: true }
)

watch(currentIndex, (value) => {
  localStorage.setItem(STORAGE_KEYS.currentIndex, String(value))
})

function selectOption(optionIndex) {
  answers.value[currentIndex.value] = optionIndex
}

function goNext() {
  if (!hasCurrentAnswer.value) {
    return
  }

  transitionName.value = 'question-next'

  if (isLastQuestion.value) {
    localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify(answers.value))
    router.push('/loading')
    return
  }

  currentIndex.value += 1
}

function goPrev() {
  if (currentIndex.value === 0) {
    return
  }

  transitionName.value = 'question-prev'
  currentIndex.value -= 1
}
</script>
