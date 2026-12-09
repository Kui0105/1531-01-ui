<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const tabs = ['全部', '佣金到账', '提现支出']
const tab = ref('全部')
const logs = [
  { type: '佣金到账', v: 28, d: '推广商品订单结算', t: '2026-11-03 15:20', s: '已到账' },
  { type: '提现支出', v: -100, d: '佣金提现 WD2026110801', t: '2026-11-08 15:20', s: '已打款' },
  { type: '佣金到账', v: 60, d: '推广服务订单结算', t: '2026-10-28 11:02', s: '已到账' },
  { type: '佣金到账', v: 140, d: '推广康复套餐结算', t: '2026-10-12 17:45', s: '已到账' },
]
const list = computed(() => (tab.value === '全部' ? logs : logs.filter((l) => l.type === tab.value)))
</script>

<template>
  <AppScreen title="佣金明细">
    <div class="pad stack">
      <section class="hero">
        <span class="t-12 o">累计佣金总额</span>
        <b class="num big">¥228.00</b>
        <div class="between">
          <span class="t-13 o">当前可提现 <b class="num">¥128.00</b></span>
          <button class="btn btn-sm wd" @click="nav.go('promotionWithdraw')">去提现</button>
        </div>
      </section>
      <div class="chips">
        <button v-for="t in tabs" :key="t" class="chip" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <section class="card card-pad sec">
        <div v-for="l in list" :key="l.t" class="between row">
          <span>
            <b class="t-14">{{ l.type }}</b>
            <span class="t-12 muted block">{{ l.d }}</span>
            <span class="t-12 muted block num">{{ l.t }}</span>
          </span>
          <span class="right">
            <b class="num" :class="l.v > 0 ? 't-orange' : 'ink'">{{ l.v > 0 ? '+' : '-' }}¥{{ Math.abs(l.v).toFixed(2) }}</b>
            <span class="t-12 muted">{{ l.s }}</span>
          </span>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 6px; padding: 20px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #ffa043, var(--c-primary) 45%, var(--c-primary-deep)); }
.o { opacity: 0.9; }
.big { font-size: 32px; font-weight: 800; }
.wd { color: var(--c-primary-deep); background: #fff; }
.row + .row { padding-top: 12px; box-shadow: inset 0 1px 0 var(--c-line); }
.block { display: block; margin-top: 2px; }
.right { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
.ink { color: var(--c-ink); }
</style>
