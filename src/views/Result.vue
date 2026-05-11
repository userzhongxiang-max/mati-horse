<template>
  <section class="page result-page">
    <Transition name="result-rise" appear>
      <ResultCard v-if="payload" :payload="payload" />
    </Transition>

    <div v-if="payload" class="result-actions">
      <button class="primary-button compact share-button" type="button" :disabled="isSharing" @click="sharePoster">
        <span>{{ isSharing ? '生成中' : '分享海报' }}</span>
        <strong>IMG</strong>
      </button>
      <button class="secondary-button" type="button" @click="restart">重新测试</button>
      <button class="primary-button compact" type="button" @click="copyResult">
        <span>{{ copied ? '已复制' : '复制结果' }}</span>
        <strong>{{ copied ? 'OK' : 'COPY' }}</strong>
      </button>
    </div>

    <p v-if="shareMessage" class="share-hint">{{ shareMessage }}</p>

    <div v-if="showPoster" class="poster-modal" role="dialog" aria-modal="true" aria-label="分享海报预览">
      <div class="poster-modal-panel">
        <button class="poster-close" type="button" aria-label="关闭海报预览" @click="closePoster">×</button>
        <img :src="posterUrl" alt="MAG-16 马格测试结果分享海报" />
        <p>{{ isWechat ? '请长按图片本身保存完整长图，再发给好友或朋友圈。' : '可以长按图片保存完整长图，也可以下载后分享到微信。' }}</p>
        <button v-if="!isWechat" class="secondary-button" type="button" @click="savePoster">
          保存图片
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import ResultCard from '../components/ResultCard.vue'
import { totalQuestions } from '../data/questions'
import { results } from '../data/results'
import {
  STORAGE_KEYS,
  calculateResult,
  createMentalIndex,
  readStoredJson
} from '../utils/calculateResult'
import {
  createResultPoster,
  downloadPoster,
  isWechatBrowser,
  tryNativeImageShare
} from '../utils/sharePoster'

const router = useRouter()
const payload = ref(null)
const copied = ref(false)
const isSharing = ref(false)
const showPoster = ref(false)
const posterUrl = ref('')
const posterDownloadUrl = ref('')
const shareMessage = ref('')
const isWechat = computed(() => isWechatBrowser())

onMounted(() => {
  const storedResult = readStoredJson(STORAGE_KEYS.result, null)
  const answers = readStoredJson(STORAGE_KEYS.answers, [])

  if (Array.isArray(answers) && answers.length >= totalQuestions) {
    payload.value = {
      ...calculateResult(answers),
      energy: storedResult?.energy || createMentalIndex()
    }
    localStorage.setItem(STORAGE_KEYS.result, JSON.stringify(payload.value))
    return
  }

  if (storedResult?.result) {
    payload.value = {
      ...storedResult,
      result: results[storedResult.code] || storedResult.result
    }
    return
  }

  router.replace('/')
})

onBeforeUnmount(() => {
  revokePosterUrl()
})

function restart() {
  localStorage.removeItem(STORAGE_KEYS.result)
  localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify([]))
  localStorage.setItem(STORAGE_KEYS.currentIndex, '0')
  router.push('/test')
}

async function copyResult() {
  if (!payload.value) {
    return
  }

  const text = [
    `我的 MAG-16 马格：${payload.value.result.name}`,
    `人格代码：${payload.value.code}`,
    `今日精神状态指数：${payload.value.energy}%`,
    `标签：${payload.value.result.tags.map((tag) => `#${tag}`).join(' ')}`,
    payload.value.result.summary
  ].join('\n')

  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
  }

  copied.value = true
  window.setTimeout(() => {
    copied.value = false
  }, 1600)
}

async function sharePoster() {
  if (!payload.value || isSharing.value) {
    return
  }

  isSharing.value = true
  shareMessage.value = ''

  try {
    revokePosterUrl()
    const poster = await createResultPoster(payload.value)
    posterUrl.value = poster.dataUrl
    posterDownloadUrl.value = poster.url

    let shared = false
    try {
      shared = await tryNativeImageShare(poster.file, payload.value)
    } catch (error) {
      if (error?.name === 'AbortError') {
        shareMessage.value = '已取消分享，海报已生成，可再次点击分享。'
        return
      }
      showPoster.value = true
      shareMessage.value = '系统分享没有成功打开，已生成海报预览。'
      return
    }

    if (shared) {
      shareMessage.value = '已打开系统分享面板，可以选择微信发送图片。'
      return
    }

    showPoster.value = true
    shareMessage.value = isWechat.value
      ? '微信内不能被网页强制吊起分享面板，已生成海报，可长按保存。'
      : '当前浏览器不支持直接分享图片，已生成海报预览。'
  } catch (error) {
    showPoster.value = Boolean(posterUrl.value)
    shareMessage.value = '分享海报生成失败，请稍后再试。'
  } finally {
    isSharing.value = false
  }
}

function closePoster() {
  showPoster.value = false
}

function savePoster() {
  if (!posterDownloadUrl.value || !payload.value) {
    return
  }

  downloadPoster(posterDownloadUrl.value, `MAG-16-${payload.value.code}.png`)
}

function revokePosterUrl() {
  if (posterDownloadUrl.value) {
    URL.revokeObjectURL(posterDownloadUrl.value)
    posterDownloadUrl.value = ''
  }
  posterUrl.value = ''
}
</script>
