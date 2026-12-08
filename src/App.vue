<script setup>
import { computed, provide, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { allPages, pageGroups } from './router.js'

const route = useRoute()
const router = useRouter()
const toast = ref('')
let toastTimer

const currentTitle = computed(() => route.meta.title || '首页')

function openPage(page, query) {
  if (page.component) {
    router.push({ path: page.path, query })
    return
  }
  showToast(`「${page.label}」高保真页面设计中`)
}

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 1800)
}

function onNavigate(key, query) {
  const page = allPages.find((p) => p.key === key)
  if (page) openPage(page, query)
  else showToast('该页面高保真设计中')
}

function goBack() {
  if (window.history.state?.back) router.back()
  else router.push('/home')
}

provide('nav', { go: onNavigate, back: goBack, toast: showToast, replace: (key, query) => {
  const page = allPages.find((p) => p.key === key)
  if (page) router.replace({ path: page.path, query })
} })
</script>

<template>
  <div class="stage">
    <aside class="nav" aria-label="页面导航">
      <div class="nav-brand">
        <img src="/assets/icons/icon-rehab-white.png" alt="" class="nav-logo" />
        <div>
          <p class="nav-eyebrow">HIGH-FIDELITY UI</p>
          <h1 class="nav-title">了凡乐享</h1>
        </div>
      </div>
      <div v-for="group in pageGroups" :key="group.title" class="nav-group">
        <p class="nav-group-title">
          {{ group.title }}
          <span class="nav-count">{{ group.pages.filter((p) => p.component).length }}/{{ group.pages.length }}</span>
        </p>
        <ul class="nav-list">
          <li v-for="page in group.pages" :key="page.label">
            <button
              class="nav-item"
              :class="{ active: page.path === route.path, ready: page.component }"
              :aria-current="page.path === route.path ? 'page' : undefined"
              @click="openPage(page)"
            >
              <span class="nav-dot" aria-hidden="true"></span>
              <span class="nav-label">{{ page.label }}</span>
              <span v-if="!page.component" class="nav-pending">设计中</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>

    <main class="canvas">
      <header class="canvas-head">
        <div>
          <p class="canvas-eyebrow">iPhone · 375 × 812 设计基准</p>
          <h2 class="canvas-title">{{ currentTitle }}</h2>
        </div>
        <div class="palette" aria-label="设计主色">
          <span class="swatch" style="background:#FD8B27" title="主色 #FD8B27"></span>
          <span class="swatch" style="background:#185EAF" title="辅色 #185EAF"></span>
          <span class="swatch" style="background:#7F807A" title="辅色 #7F807A"></span>
        </div>
      </header>

      <div class="device">
        <div class="device-screen">
          <router-view v-slot="{ Component }">
            <transition name="page" mode="out-in">
              <component :is="Component" @navigate="onNavigate" @toast="showToast" />
            </transition>
          </router-view>
          <transition name="toast">
            <div v-if="toast" class="toast" role="status">{{ toast }}</div>
          </transition>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.stage {
  display: flex;
  gap: 40px;
  min-height: 100vh;
  padding: 24px;
  background:
    radial-gradient(1200px 600px at 85% -10%, rgba(253, 139, 39, 0.12), transparent 60%),
    radial-gradient(900px 500px at -10% 110%, rgba(24, 94, 175, 0.12), transparent 60%),
    #eef1f5;
}

.nav {
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: none;
  width: 236px;
  height: calc(100vh - 48px);
  padding: 20px 14px;
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 22px;
  box-shadow: 0 12px 40px rgba(24, 94, 175, 0.08);
  backdrop-filter: blur(16px);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 6px;
}

.nav-logo {
  width: 40px;
  height: 40px;
  padding: 8px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--c-primary), var(--c-primary-deep));
  box-shadow: var(--shadow-orange);
}

.nav-eyebrow {
  margin: 0;
  font: 600 10px/1.4 var(--font-num);
  letter-spacing: 0.14em;
  color: var(--c-blue);
}

.nav-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.nav-group-title {
  display: flex;
  justify-content: space-between;
  margin: 0 0 8px;
  padding: 0 8px;
  font-size: 12px;
  color: var(--c-gray);
}

.nav-count {
  font-family: var(--font-num);
  font-weight: 600;
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  font-size: 14px;
  color: #a3a49f;
  text-align: left;
  border-radius: 10px;
  transition: background 0.2s var(--ease), color 0.2s var(--ease), transform 0.2s var(--ease);
}

.nav-item.ready {
  color: var(--c-ink);
}

.nav-item:hover {
  background: var(--c-blue-soft);
  transform: translateX(2px);
}

.nav-item.active {
  color: #fff;
  background: linear-gradient(135deg, var(--c-primary), var(--c-primary-deep));
  box-shadow: var(--shadow-orange);
}

.nav-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.5;
}

.nav-label {
  flex: 1;
}

.nav-pending {
  font-size: 11px;
  color: #b9bab5;
}

.canvas {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  flex: 1;
  min-width: 0;
}

.canvas-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 403px;
}

.canvas-eyebrow {
  margin: 0;
  font-size: 12px;
  color: var(--c-gray);
}

.canvas-title {
  margin: 2px 0 0;
  font-size: 22px;
}

.palette {
  display: flex;
  gap: 6px;
}

.swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

.device {
  padding: 14px;
  border-radius: 56px;
  background: linear-gradient(145deg, #2a3140, #0f141c);
  box-shadow: 0 40px 80px rgba(15, 63, 122, 0.25), inset 0 0 0 2px #3b4352;
}

.device-screen {
  position: relative;
  width: 375px;
  height: 812px;
  overflow: hidden;
  border-radius: 44px;
  background: var(--c-bg);
}

.toast {
  position: absolute;
  left: 50%;
  bottom: 110px;
  z-index: 50;
  padding: 10px 18px;
  font-size: 14px;
  color: #fff;
  white-space: nowrap;
  background: rgba(27, 34, 48, 0.88);
  border-radius: 999px;
  transform: translateX(-50%);
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.25s var(--ease), transform 0.25s var(--ease);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s var(--ease), transform 0.3s var(--ease);
}

.page-enter-from {
  opacity: 0;
  transform: translateX(16px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}

@media (max-width: 760px) {
  .stage {
    flex-direction: column;
    gap: 16px;
    padding: 12px;
  }
  .nav {
    position: static;
    width: 100%;
    height: auto;
    max-height: 220px;
  }
  .canvas-head {
    width: 100%;
  }
  .device {
    padding: 0;
    background: none;
    box-shadow: none;
  }
}
</style>
