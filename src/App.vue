<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useHead } from '@unhead/vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import RouteStrip from './components/RouteStrip.vue'
import CareerSection from './components/CareerSection.vue'
import IntelSection from './components/IntelSection.vue'
import AppointmentDeed from './components/AppointmentDeed.vue'
import CoronationSection from './components/CoronationSection.vue'
import PolicySection from './components/PolicySection.vue'
import QuoteSection from './components/QuoteSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import type { PageMode } from './types'

const MODE_KEY = 'li-mode'

// 预渲染的 HTML 固定为酋长模式；客户端挂载后再恢复本地保存的头衔，避免水合不一致。
// index.html 中的内联脚本会提前把头衔写到 <html data-mode>，保证首帧样式正确。
const mode = ref<PageMode>('chief')
const coronation = useTemplateRef('coronation')

useHead({
  // 覆盖 unhead 服务端渲染的默认值（lang="en" 与不含 viewport-fit 的 viewport）。
  htmlAttrs: { lang: 'zh-CN' },
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1.0, viewport-fit=cover' }],
  title: computed(() => (mode.value === 'chief' ? '李酋长 · 铜带省就职档案' : '李部长 · 候任档案')),
})

watch(mode, (value) => {
  document.documentElement.dataset.mode = value
})

onMounted(() => {
  try {
    if (localStorage.getItem(MODE_KEY) === 'minister') mode.value = 'minister'
  } catch {
    // 无法读取 localStorage 时保持默认的酋长模式。
  }
})

function changeMode(value: PageMode) {
  mode.value = value
  coronation.value?.followMode(value)
  try {
    localStorage.setItem(MODE_KEY, value)
  } catch {
    // 隐私模式下无法写入 localStorage 时，仍保留当前会话的切换。
  }
}
</script>

<template>
  <a class="skip-link" href="#main-content">跳至正文</a>
  <div class="rail" aria-hidden="true"><span class="s1"></span><span class="s2"></span><span class="s3"></span></div>

  <div id="page" :data-mode="mode">
    <SiteHeader :mode="mode" @change="changeMode" />

    <main id="main-content">
      <HeroSection />
      <RouteStrip />
      <CareerSection />
      <IntelSection />
      <AppointmentDeed />
      <CoronationSection ref="coronation" />
      <PolicySection />
      <QuoteSection />
    </main>

    <SiteFooter />
  </div>
</template>
