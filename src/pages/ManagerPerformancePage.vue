<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { staffPerformance } from '../managerPerformance.js'

const nav = inject('nav')
const months = ['2026-12', '2026-11', '2026-10']
const month = ref(0)
const store = [
  { v: '460', l: '服务人次' },
  { v: '4.9', l: '平均满意度' },
  { v: '2', l: '投诉扣分' },
  { v: '96%', l: '目标完成率' },
]
</script>

<template>
  <AppScreen title="绩效" tab="managerPerformance" role="manager" :back="false">
    <div class="pad stack">
      <section class="card card-pad head">
        <span class="grow"><b class="t-16">静安运动康复中心</b><span class="t-12 muted block">门店人员 {{ staffPerformance.length }} 人</span></span>
        <button class="t-12 muted month" aria-label="切换统计月份" @click="month = (month + 1) % months.length">统计月份<b class="num">{{ months[month].replace('-', ' 年 ') }} 月 ›</b></button>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">门店概览</h2>
        <div class="grid4">
          <div v-for="m in store" :key="m.l" class="m"><b class="num">{{ m.v }}</b><span class="t-12 muted">{{ m.l }}</span></div>
        </div>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">人员绩效</h2>
        <button v-for="s in staffPerformance" :key="s.id" class="person" @click="nav.go('managerStaffPerformance', { id: s.id })">
          <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
          <span class="grow info">
            <span><b class="t-14">{{ s.name }}</b> <span class="t-12 muted">{{ s.lv }}</span></span>
            <span class="t-12 muted num">完成 {{ s.done }} / {{ s.goal }} {{ s.unit }} · 满意度 {{ s.sat }}</span>
            <span class="bar" aria-hidden="true"><i :style="{ width: `${Math.min(100, (s.done / s.goal) * 100)}%` }"></i></span>
          </span>
          <b class="grade num" :class="`g-${s.grade}`" :aria-label="`绩效等级 ${s.grade}`">{{ s.grade }}</b>
          <Icon name="right" :size="14" />
        </button>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.head { display: flex; align-items: center; }
.block { display: block; margin-top: 3px; }
.month { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.month b { font-size: 14px; color: var(--c-ink); }
.grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 12px; }
.m { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0; background: #f7f9fc; border-radius: 12px; }
.m b { font-size: 18px; color: var(--c-primary-deep); }
.person { display: flex; align-items: center; gap: 12px; width: 100%; padding: 14px 0; text-align: left; box-shadow: inset 0 -1px 0 var(--c-line); }
.person:last-child { padding-bottom: 0; box-shadow: none; }
.person > svg { flex: none; color: #b0b6c0; }
.info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.bar { display: block; height: 6px; overflow: hidden; background: #f1f3f6; border-radius: 3px; }
.bar i { display: block; height: 100%; background: var(--c-primary); border-radius: 3px; }
.ava { flex: none; width: 40px; height: 40px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.grade { display: grid; flex: none; place-items: center; width: 30px; height: 30px; font-size: 15px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 10px; }
.grade.g-S { color: #fff; background: var(--c-primary); }
.grade.g-B { color: #6b7383; background: #f1f3f6; }
</style>
