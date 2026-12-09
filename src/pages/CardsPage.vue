<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const tab = ref('可使用')
const cards = [
  { t: '筋膜放松体验卡', d: '3 次卡 · 剩余 2 次', exp: '2027-02-28', s: '可使用', tone: 'blue' },
  { t: '膝关节运动康复疗程卡', d: '10 次卡 · 剩余 7 次', exp: '2027-06-30', s: '可使用', tone: 'orange' },
  { t: '颈肩腰放松次卡', d: '5 次卡 · 已用完', exp: '2026-10-31', s: '已失效', tone: 'gray' },
]
const list = computed(() => cards.filter((c) => c.s === tab.value))
</script>

<template>
  <AppScreen title="我的卡包">
    <div class="seg">
      <button v-for="t in ['可使用', '已失效']" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
    </div>
    <div class="pad stack list">
      <article v-for="c in list" :key="c.t" class="vc" :class="c.tone">
        <b class="t-14">{{ c.t }}</b>
        <span class="t-12 o">{{ c.d }}</span>
        <div class="between foot">
          <span class="t-12 o num">有效期至 {{ c.exp }}</span>
          <button v-if="c.s === '可使用'" class="btn btn-sm lite" @click="nav.go('booking')">去预约</button>
        </div>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">暂无卡券</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.list { padding-top: 12px; }
.vc { display: flex; flex-direction: column; gap: 6px; padding: 18px; color: #fff; border-radius: 20px; }
.vc.blue { background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue)); }
.vc.orange { background: linear-gradient(130deg, #ffa043, var(--c-primary-deep)); }
.vc.gray { background: linear-gradient(130deg, #9aa0a8, #7f807a); }
.o { opacity: 0.85; }
.foot { margin-top: 10px; }
.lite { color: #fff; background: rgba(255, 255, 255, 0.22); }
.empty { padding: 60px 0; text-align: center; }
</style>
