<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { findStaff } from '../managerPerformance.js'

const route = useRoute()
const s = computed(() => findStaff(route.query.id))
const months = ['2026 年 12 月', '2026 年 11 月', '2026 年 10 月']
const month = ref(0)
const metrics = computed(() => [
  { v: s.value.grade, l: '绩效等级' },
  { v: s.value.sat, l: '客户满意度' },
  s.value.manager ? { v: s.value.teamRate, l: '团队绩效达标率' } : { v: s.value.deduct, l: '投诉扣分' },
  { v: s.value.coef.toFixed(1), l: '绩效系数' },
])
const pct = (done, goal) => Math.min(100, Math.round((done / goal) * 100))
const money = (n) => '¥' + n.toLocaleString('en-US')
</script>

<template>
  <AppScreen title="人员绩效详情" role="manager">
    <div class="pad stack">
      <section class="card card-pad head">
        <span class="avatar-round ava"><img :src="s.img" :alt="`${s.name}头像`" /></span>
        <span class="grow">
          <b class="t-16">{{ s.name }}</b>
          <span class="t-12 muted block">{{ s.lv }} · {{ months[month] }}</span>
        </span>
        <button class="t-12 muted month" aria-label="切换统计月份" @click="month = (month + 1) % months.length">切换月份 ›</button>
      </section>

      <section v-if="s.manager" class="card card-pad">
        <h2 class="sec-title">门店经营目标</h2>
        <div v-for="g in s.goals" :key="g.l" class="goal-item">
          <div class="goal-row t-13">
            <span class="muted">{{ g.l }}</span>
            <b class="num">{{ money(g.done) }} / {{ money(g.goal) }}</b>
            <strong class="num t-orange">{{ pct(g.done, g.goal) }}%</strong>
          </div>
          <div class="bar"><i :style="{ width: `${pct(g.done, g.goal)}%` }"></i></div>
        </div>
      </section>

      <section v-else class="card card-pad">
        <div class="between">
          <b class="t-15">月度目标完成</b>
          <strong class="num t-orange">{{ s.done }} / {{ s.goal }} {{ s.unit }}</strong>
        </div>
        <div class="bar gap"><i :style="{ width: `${pct(s.done, s.goal)}%` }"></i></div>
        <p class="t-12 muted num">已完成 {{ s.done }} {{ s.unit }} · 目标 {{ s.goal }} {{ s.unit }}</p>
      </section>

      <section class="card card-pad">
        <h2 class="sec-title">绩效评分</h2>
        <div class="grid4">
          <div v-for="m in metrics" :key="m.l" class="m"><b class="num">{{ m.v }}</b><span class="t-12 muted">{{ m.l }}</span></div>
        </div>
      </section>

      <section class="card card-pad">
        <h2 class="sec-title">薪酬预估</h2>
        <div v-for="[l, v] in s.pay" :key="l" class="between line t-13"><span class="muted">{{ l }}</span><b class="num">¥{{ v }}</b></div>
        <div class="between total"><b class="t-15">预估实发</b><strong class="num t-orange">¥{{ s.total }}</strong></div>
        <p class="t-12 muted">示例估算，提成和个税按管理端配置及实际核算。</p>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.head { display: flex; align-items: center; gap: 12px; }
.ava { flex: none; width: 48px; height: 48px; background: var(--c-blue-soft); }
.ava img { object-fit: cover; }
.block { display: block; margin-top: 4px; }
.month { flex: none; padding: 6px 10px; background: #f5f7fa; border-radius: 999px; }
.goal-item { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; }
.goal-row { display: flex; align-items: center; gap: 8px; }
.goal-row span { flex: 1; }
.goal-row strong { min-width: 40px; text-align: right; }
.bar { height: 8px; overflow: hidden; background: #f1f3f6; border-radius: 4px; }
.bar.gap { margin-top: 12px; }
.bar i { display: block; height: 100%; background: var(--c-primary); border-radius: 4px; }
p { margin: 10px 0 0; line-height: 1.5; }
.grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 12px; }
.m { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 2px; text-align: center; background: #f7f9fc; border-radius: 12px; }
.m b { font-size: 20px; color: var(--c-primary-deep); }
.line { padding: 8px 0; }
.total { padding-top: 12px; margin-top: 4px; box-shadow: inset 0 1px 0 var(--c-line); }
.total strong { font-size: 20px; }
</style>
