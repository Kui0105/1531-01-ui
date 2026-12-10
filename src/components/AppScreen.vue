<script setup>
import { computed, inject, ref } from 'vue'
import Icon from './Icon.vue'
import { employee } from '../employee.js'

const props = defineProps({
  title: { type: String, default: '' },
  back: { type: Boolean, default: true },
  tab: { type: String, default: '' },
  immersive: { type: Boolean, default: false },
  bg: { type: String, default: 'soft' },
  dark: { type: Boolean, default: false },
  hideBar: { type: Boolean, default: false },
  role: { type: String, default: 'user' },
})

const nav = inject('nav')
const scroller = ref(null)
const scrolled = ref(false)
function onScroll(event) {
  const el = event?.currentTarget ?? scroller.value
  if (!el) return
  scrolled.value = el.scrollTop > (props.immersive ? 120 : 8)
}

const userTabs = [
  { go: 'home', label: '首页', icon: 'home' },
  { go: 'serviceList', label: '服务', icon: 'service' },
  { go: 'products', label: '商城', icon: 'mall' },
  { go: 'messages', label: '消息', icon: 'message', badge: 3 },
  { go: 'my', label: '我的', icon: 'my' },
]
const employeeTabs = [
  { go: 'employee', label: '工作台', svg: 'home' },
  { go: 'therapistSchedule', label: '排班', svg: 'calendar' },
  { go: 'therapistCustomers', label: '客户', svg: 'user' },
  { go: 'therapistMessages', label: '消息', svg: 'message', badge: 5 },
  { go: 'therapistPerformance', label: '绩效', svg: 'chart' },
]
const managerTabs = [
  { go: 'managerWorkbench', label: '工作台', svg: 'home' },
  { go: 'managerSchedule', label: '排班', svg: 'calendar' },
  { go: 'managerCustomers', label: '客户', svg: 'user' },
  { go: 'managerMessages', label: '消息', svg: 'message', badge: 5 },
  { go: 'managerPerformance', label: '绩效', svg: 'chart' },
]
const tabs = computed(() => {
  if (props.role === 'employee') {
    return employee.current?.kind === '康复师Ⅱ' ? employeeTabs.filter((t) => t.go !== 'therapistPerformance') : employeeTabs
  }
  return props.role === 'manager' ? managerTabs : userTabs
})

defineExpose({ scroller })
</script>

<template>
  <div class="screen" :class="[`bg-${bg}`, { dark: dark && !scrolled }]">
    <div class="status" :class="{ solid: scrolled || (!immersive && bg === 'white') }">
      <span class="status-time">9:41</span>
      <span class="status-icons" aria-label="蜂窝信号满格，Wi-Fi 已连接，电量充足">
        <i class="sig" aria-hidden="true"><b></b><b></b><b></b><b></b></i>
        <i class="wifi" aria-hidden="true"></i>
        <i class="bat" aria-hidden="true"></i>
      </span>
    </div>
    <div v-if="!hideBar" class="wxbar" :class="{ solid: scrolled || (!immersive && bg === 'white') }">
      <slot name="left">
        <button v-if="back" class="back" :class="{ float: immersive && !scrolled }" aria-label="返回" @click="nav.back()">
          <Icon name="back" :size="20" :stroke="2.2" />
        </button>
      </slot>
      <h1 v-if="title" class="bar-title" :class="{ hide: immersive && !scrolled }">{{ title }}</h1>
      <div class="capsule" aria-label="微信小程序菜单与关闭">
        <span class="cap-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="cap-split"></span>
        <span class="cap-ring"></span>
      </div>
    </div>

    <div
      ref="scroller"
      class="view"
      :class="{ 'with-tab': tab, 'with-foot': $slots.footer, immersive, 'no-bar': hideBar }"
      @scroll.passive="onScroll"
    >
      <slot />
    </div>

    <div v-if="$slots.footer" class="footer">
      <slot name="footer" />
    </div>

    <slot name="overlay" />

    <nav v-if="tab" class="tabbar" aria-label="主导航">
      <button
        v-for="t in tabs"
        :key="t.go"
        class="tab"
        :class="{ on: t.go === tab }"
        :aria-current="t.go === tab ? 'page' : undefined"
        @click="t.go !== tab && nav.replace(t.go)"
      >
        <span class="tab-ico">
          <Icon v-if="t.svg" :name="t.svg" :size="21" />
          <img v-else :src="`/assets/icons/icon-${t.icon}-${t.go === tab ? 'orange' : 'gray'}.png`" alt="" />
          <span v-if="t.badge" class="badge" :aria-label="`${t.badge} 条未读消息`">{{ t.badge }}</span>
        </span>
        <span>{{ t.label }}</span>
      </button>
    </nav>
    <div class="home-indicator" aria-hidden="true"><div></div></div>
  </div>
</template>

<style scoped>
.screen {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  color: var(--c-ink);
}
.bg-soft { background: linear-gradient(180deg, #eef4fc 0%, #f5f8fc 30%, #f7f9fc 100%); }
.bg-white { background: #fff; }
.bg-plain { background: var(--c-bg); }

.status,
.wxbar {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 30;
  color: var(--c-ink);
  transition: background 0.3s var(--ease), box-shadow 0.3s var(--ease), color 0.3s;
}
.dark .status,
.dark .wxbar { color: #fff; }
.status {
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 47px;
  padding: 14px 30px 0 34px;
}
.status.solid,
.wxbar.solid {
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.wxbar.solid { box-shadow: 0 1px 0 rgba(27, 34, 48, 0.06); }
.status-time { font: 600 15px/1 var(--font-num); }
.status-icons { display: flex; align-items: center; gap: 5px; }
.sig { display: flex; align-items: flex-end; gap: 1.5px; height: 11px; }
.sig b { width: 3px; background: currentColor; border-radius: 1px; }
.sig b:nth-child(1) { height: 4px; }
.sig b:nth-child(2) { height: 6px; }
.sig b:nth-child(3) { height: 8.5px; }
.sig b:nth-child(4) { height: 11px; }
.wifi {
  width: 15px;
  height: 11px;
  background: currentColor;
  clip-path: polygon(50% 100%, 0 30%, 15% 12%, 50% 0, 85% 12%, 100% 30%);
  border-radius: 2px;
}
.bat { position: relative; width: 24px; height: 11px; border: 1.5px solid currentColor; border-radius: 3.5px; }
.bat::after { content: ''; position: absolute; inset: 1.5px 3px 1.5px 1.5px; background: currentColor; border-radius: 1.5px; }

.wxbar {
  top: 47px;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 108px 0 8px;
}
.back {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  transition: background 0.25s var(--ease);
}
.back.float {
  color: var(--c-ink);
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 4px 12px rgba(15, 63, 122, 0.14);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.bar-title {
  position: absolute;
  left: 50%;
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  white-space: nowrap;
  transform: translateX(-50%);
  transition: opacity 0.25s;
}
.bar-title.hide { opacity: 0; }
.capsule {
  position: absolute;
  right: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  color: var(--c-ink);
  border: 1px solid rgba(27, 34, 48, 0.06);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.cap-dots { display: flex; align-items: center; gap: 3px; height: 16px; }
.cap-dots i { flex-shrink: 0; width: 4px; height: 4px; border-radius: 50%; background: currentColor; }
.cap-split { flex-shrink: 0; width: 1px; height: 16px; background: currentColor; opacity: 0.18; }
.cap-ring {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-radius: 50%;
}
.cap-ring::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }

.view {
  position: relative;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  padding: 99px 0 40px;
}
.view::-webkit-scrollbar { display: none; }
.view.immersive,
.view.no-bar { padding-top: 0; }
.view.with-tab { padding-bottom: 108px; }
.view.with-foot { padding-bottom: 104px; }

.footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 25;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px 30px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 -8px 24px -12px rgba(24, 94, 175, 0.18);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.tabbar {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 24px;
  z-index: 25;
  display: flex;
  align-items: center;
  height: 64px;
  padding: 0 6px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #fff;
  border-radius: 999px;
  box-shadow: 0 14px 34px -10px rgba(24, 94, 175, 0.24), 0 2px 6px rgba(27, 34, 48, 0.04);
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
}
.tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  flex: 1;
  height: 52px;
  font-size: 11px;
  color: #8a93a3;
  border-radius: 999px;
  transition: color 0.2s, background 0.25s var(--ease);
}
.tab:not(.on):hover { background: rgba(253, 139, 39, 0.06); }
.tab.on {
  font-weight: 700;
  color: #fff;
  background: var(--c-primary);
  box-shadow: 0 8px 16px -8px rgba(234, 111, 11, 0.6);
}
.tab-ico { position: relative; display: flex; align-items: center; justify-content: center; width: 26px; height: 26px; }
.tab-ico img { display: block; width: 23px; height: 23px; object-fit: contain; }
.tab.on .tab-ico img { filter: brightness(0) invert(1); }
.badge {
  position: absolute;
  top: -6px;
  right: -8px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  font: 700 10px/16px var(--font-num);
  color: #fff;
  text-align: center;
  background: #f0483e;
  border: 2px solid #fff;
  border-radius: 8px;
  box-sizing: content-box;
}

.home-indicator {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  z-index: 31;
  display: flex;
  justify-content: center;
  pointer-events: none;
}
.home-indicator div { width: 134px; height: 5px; border-radius: 3px; background: var(--c-ink); }
.dark .home-indicator div { background: #fff; }
</style>
