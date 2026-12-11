<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { findStaff } from '../managerPerformance.js'

const route = useRoute()
const s = computed(() => findStaff(route.query.id))
const months = ['2026-12', '2026-11', '2026-10']
const month = ref(0)
const metrics = computed(() => [
  { v: s.value.grade, l: '绩效等级' },
  { v: s.value.sat, l: '客户满意度' },
  { v: s.value.deduct, l: '投诉扣分' },
  { v: s.value.coef.toFixed(1), l: '绩效系数' },
])
const reached = computed(() => s.value.done >= s.value.goal)
const percent = computed(() => Math.min(100, (s.value.done / s.value.goal) * 100))
const diff = computed(() => Math.abs(s.value.done - s.value.goal))
</script>

<template>
  <AppScreen title="绩效详情" role="manager">
    <div class="pad stack">
      <section class="card card-pad head">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <span class="grow"><b class="t-16">{{ s.name }}</b><span class="t-12 muted block">{{ s.role }} · {{ s.lv }}</span></span>
        <button class="t-12 muted month" aria-label="切换统计月份" @click="month = (month + 1) % months.length">统计月份<b class="num">{{ months[month].replace('-', ' 年 ') }} 月 ›</b></button>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">月度目标完成</h2>
        <div class="between goal">
          <b class="num big">{{ s.done }}<small> / {{ s.goal }} {{ s.unit }}</small></b>
          <span class="tag" :class="{ 'tag-gold': !reached }">{{ reached ? '已完成' : '未达成' }}</span>
        </div>
        <div class="bar"><i :style="{ width: `${percent}%` }"></i></div>
        <p class="t-12 muted num">
          已完成 {{ s.done }} {{ s.unit }} · {{ reached ? `超出目标 ${diff}` : `距目标还差 ${diff}` }} {{ s.unit }}
        </p>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">绩效评分</h2>
        <div class="grid4">
          <div v-for="m in metrics" :key="m.l" class="m"><b class="num">{{ m.v }}</b><span class="t-12 muted">{{ m.l }}</span></div>
        </div>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">薪酬预估</h2>
        <div v-for="[l, v] in s.pay" :key="l" class="between line t-13"><span class="muted">{{ l }}</span><span class="num">¥{{ v }}</span></div>
        <div class="between total"><b class="t-14">预估实发</b><b class="num t-orange">¥{{ s.total }}</b></div>
        <p class="t-12 muted">该金额为原型估算，实际发放以管理端核算为准，预估金额未扣除个人所得税。</p>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.head { display: flex; align-items: center; gap: 12px; }
.ava { flex: none; width: 44px; height: 44px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.block { display: block; margin-top: 3px; }
.month { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.month b { font-size: 14px; color: var(--c-ink); }
.goal { margin: 10px 0 8px; }
.big { font-size: 26px; }
.big small { font-size: 13px; color: #8a93a3; }
.bar { height: 8px; overflow: hidden; background: #f1f3f6; border-radius: 4px; }
.bar i { display: block; height: 100%; background: var(--c-primary); border-radius: 4px; }
p { margin: 10px 0 0; line-height: 1.5; }
.grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 12px; }
.m { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0; background: #f7f9fc; border-radius: 12px; }
.m b { font-size: 20px; color: var(--c-primary-deep); }
.line { padding: 8px 0; }
.total { padding-top: 10px; margin-top: 4px; font-size: 18px; box-shadow: inset 0 1px 0 var(--c-line); }
</style>
