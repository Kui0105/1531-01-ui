<script setup>
import { ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const month = ref('2026-12')
const metrics = [
  { v: 'S', l: '绩效等级' },
  { v: '4.9', l: '客户满意度' },
  { v: '0', l: '投诉扣分' },
  { v: '1.2', l: '绩效系数' },
]
const pay = [
  { l: '基本薪酬', v: '2160.00' },
  { l: '岗位津贴', v: '700.00' },
  { l: '绩效奖金', v: '600.00' },
  { l: '超额工时费', v: '1200.00' },
  { l: '服务提成', v: '3.50' },
]
</script>

<template>
  <AppScreen title="绩效" tab="therapistPerformance" role="employee" :back="false">
    <div class="pad stack">
      <section class="card card-pad head">
        <span class="grow"><b class="t-16">林教练</b><span class="t-12 muted block">康复师 · 高级康复师</span></span>
        <label class="t-12 muted month">统计月份<input v-model="month" type="month" class="num" aria-label="统计月份" /></label>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">月度目标完成</h2>
        <div class="between goal"><b class="num big">120<small> / 120 人次</small></b><span class="tag">已完成</span></div>
        <div class="bar"><i style="width: 100%"></i></div>
        <p class="t-12 muted">已完成 120 人次 · 超出职级基础服务量 20 人次</p>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">绩效评分</h2>
        <div class="grid4">
          <div v-for="m in metrics" :key="m.l" class="m"><b class="num">{{ m.v }}</b><span class="t-12 muted">{{ m.l }}</span></div>
        </div>
      </section>
      <section class="card card-pad">
        <h2 class="sec-title">薪酬预估</h2>
        <div v-for="p in pay" :key="p.l" class="between line t-13"><span class="muted">{{ p.l }}</span><span class="num">¥{{ p.v }}</span></div>
        <div class="between total"><b class="t-14">预估实发</b><b class="num t-orange">¥4663.50</b></div>
        <p class="t-12 muted">该金额为原型估算，实际发放以管理端核算为准，预估金额未扣除个人所得税。</p>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.head { display: flex; align-items: center; }
.block { display: block; margin-top: 3px; }
.month { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.month input { font-size: 14px; font-weight: 700; color: var(--c-ink); background: none; border: 0; }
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
