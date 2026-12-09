<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const gifts = ref([
  { t: '生日专享券 ¥30', d: '全部康复服务无门槛可用', icon: 'ticket', got: false },
  { t: '双倍积分', d: '生日月消费积分翻倍', icon: 'sparkle', got: true },
  { t: '筋膜放松体验 1 次', d: '到店免费体验 30 分钟', icon: 'gift', got: false },
])
function claim(g) {
  g.got = true
  nav.toast(`已领取：${g.t}`)
}
</script>

<template>
  <AppScreen title="生日福利">
    <div class="pad stack">
      <section class="hero">
        <span class="t-12 o">孩子生日 · 12 月 18 日</span>
        <b class="h">生日月专属礼包</b>
        <span class="t-13 o">12 月 1 日 - 12 月 31 日 期间可领取并使用</span>
      </section>
      <section class="card cells">
        <div v-for="g in gifts" :key="g.t" class="cell">
          <span class="gi"><Icon :name="g.icon" :size="20" /></span>
          <span class="grow"><b class="t-14">{{ g.t }}</b><span class="t-12 muted block">{{ g.d }}</span></span>
          <button class="btn btn-sm" :class="g.got ? 'btn-line' : 'btn-primary'" :disabled="g.got" @click="claim(g)">{{ g.got ? '已领取' : '领取' }}</button>
        </div>
      </section>
      <button class="card cell" @click="nav.go('profile')">
        <span class="grow t-13">生日信息不正确？</span><span class="t-12 t-blue row" style="gap: 2px">去修改<Icon name="right" :size="12" /></span>
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 6px; padding: 22px 20px; color: #fff; border-radius: 22px; background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue)); }
.h { font-size: 22px; font-weight: 800; }
.o { opacity: 0.85; }
.gi { display: grid; place-items: center; flex: none; width: 38px; height: 38px; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 12px; }
.block { display: block; margin-top: 3px; }
</style>
