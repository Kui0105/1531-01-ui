<script setup>
import { computed, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const tabs = ['全部', '待到账', '已到账', '已失效']
const tab = ref('全部')
const orders = [
  { u: '晨跑的阿宁', p: '膝关节运动康复', s: '待到账', pts: 16, no: 'TG2026110301', note: '待到店核销', t: '2026-11-03 11:08' },
  { u: '小满', p: '运动恢复用品组合', s: '已到账', pts: 28, no: 'TG2026110201', note: '已超出售后期', t: '2026-11-02 14:26' },
  { u: '山野行者', p: '儿童体态筛查', s: '已到账', pts: 12, no: 'TG2026102701', note: '服务已完成', t: '2026-10-27 09:50' },
  { u: '小满', p: '深层肌肉放松泡沫轴', s: '已失效', pts: 0, no: 'TG2026102002', note: '订单已退款', t: '2026-10-20 18:12' },
]
const list = computed(() => (tab.value === '全部' ? orders : orders.filter((o) => o.s === tab.value)))
const tone = { 待到账: 'wait', 已到账: 'ok', 已失效: 'off' }
</script>

<template>
  <AppScreen title="推广订单">
    <div class="pad stack">
      <section class="card card-pad between">
        <span class="t-13 muted">推广订单总数</span>
        <b class="num t-18">{{ orders.length }} 单</b>
      </section>
      <div class="chips">
        <button v-for="t in tabs" :key="t" class="chip" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <section v-for="o in list" :key="o.no" class="card card-pad sec">
        <div class="between">
          <b class="t-14">{{ o.u }}</b>
          <span class="tag" :class="tone[o.s]">{{ o.s }}</span>
        </div>
        <div class="between t-13">
          <span>{{ o.p }}</span>
          <span class="muted">获得积分 <b class="num t-orange">{{ o.pts }}</b></span>
        </div>
        <div class="meta t-12 muted num">
          <span>订单编号 {{ o.no }} · {{ o.note }}</span>
          <span>下单时间 {{ o.t }}</span>
        </div>
      </section>
      <p v-if="!list.length" class="t-13 muted empty">暂无相关订单</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.t-18 { font-size: 18px; }
.tag { padding: 2px 8px; font-size: 12px; font-weight: 600; border-radius: 8px; }
.tag.wait { color: var(--c-primary-deep); background: #fff3e6; }
.tag.ok { color: var(--c-blue); background: var(--c-blue-soft); }
.tag.off { color: #8a93a3; background: #f0f2f5; }
.meta { display: flex; flex-direction: column; gap: 2px; padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 20px 0; text-align: center; }
</style>
