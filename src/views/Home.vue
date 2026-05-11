<template>
  <section class="page home-page">
    <div class="home-content">
      <header class="home-hero">
        <div class="brand-chip">
          <span class="chip-light"></span>
          MAG-16 SYSTEM ONLINE
        </div>

        <div class="title-stack">
          <p class="kicker">MAG-16 · 马格入口</p>
          <h1>
            测测你是哪匹
            <span>精神状态小马</span>
          </h1>
          <h2>四个维度，十六种马格，一次精准捕获今天的你。</h2>
        </div>

        <div class="home-horse-stage" aria-hidden="true">
          <div class="horse-ring">
            <strong>♘</strong>
            <span class="trait-chip trait-one">冲</span>
            <span class="trait-chip trait-two">躺</span>
            <span class="trait-chip trait-three">癫</span>
            <span class="trait-chip trait-four">冷</span>
          </div>
        </div>

        <p class="intro-copy">
          不是心理诊断，是一份适合发朋友圈和小红书的互联网精神状态自救指南。
        </p>
      </header>

      <div class="home-stats" aria-label="测试信息">
        <span>
          <strong>16</strong>
          道题
        </span>
        <span>
          <strong>4</strong>
          维度
        </span>
        <span>
          <strong>2</strong>
          分钟
        </span>
      </div>

      <button class="primary-button" type="button" @click="startTest">
        <span>开始匹配我的马格</span>
        <strong>GO</strong>
      </button>
    </div>

    <p class="disclaimer">本测试仅供娱乐，不作为心理诊断依据。</p>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { STORAGE_KEYS } from '../utils/calculateResult'

const router = useRouter()

function startTest() {
  localStorage.removeItem(STORAGE_KEYS.result)
  localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify([]))
  localStorage.setItem(STORAGE_KEYS.currentIndex, '0')
  router.push('/test')
}
</script>
