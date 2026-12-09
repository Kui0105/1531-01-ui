<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { afterSales } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const a = computed(() => afterSales.find((x) => x.no === route.query.no) || afterSales.find((x) => x.type === '商品订单'))
const steps = computed(() => {
  const base = [{ t: '提交申请', d: a.value.time }, { t: '平台审核', d: a.value.status === '售后中' ? '处理中' : '2026-11-18 14:20:00' }]
  if (a.value.status === '售后驳回') return [...base, { t: '售后驳回', d: '不符合售后条件，如有疑问请联系客服' }]
  if (a.value.needReturn) base.push({ t: '寄回商品', d: a.value.status === '售后中' ? '请填写退货物流' : '已寄回' })
  return a.value.status === '售后完成' ? [...base, { t: '退款完成', d: '退款已原路返回' }] : base
})
</script>

<template>
  <AppScreen title="售后详情">
    <template #footer>
      <button class="btn btn-line grow" @click="nav.go('support')">联系客服</button>
      <button v-if="a.needReturn && a.status === '售后中'" class="btn btn-primary grow" @click="nav.go('returnLogistics', { no: a.no })">填写退货物流</button>
    </template>
    <div class="pad stack">
      <section class="card card-pad head">
        <b>{{ a.status }}</b>
        <span class="t-12">{{ a.status === '售后中' ? '平台正在处理您的申请，预计 1-3 个工作日内完成' : a.status === '售后完成' ? '退款已完成，请留意微信支付到账通知' : '申请已驳回' }}</span>
      </section>
      <section class="card card-pad sec">
        <h2 class="sec-title">处理进度</h2>
        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s.t" :class="{ on: i === steps.length - 1 }"><b class="t-14">{{ s.t }}</b><span class="t-12 muted">{{ s.d }}</span></li>
        </ol>
      </section>
      <section class="card cells">
        <div class="cell"><span class="cell-label">售后单号</span><span class="cell-value num">{{ a.no }}</span></div>
        <div class="cell"><span class="cell-label">售后商品</span><span class="cell-value">{{ a.name }}</span></div>
        <div class="cell"><span class="cell-label">售后类型</span><span class="cell-value">{{ a.needReturn ? '退货退款' : '仅退款' }}</span></div>
        <div class="cell"><span class="cell-label">申请原因</span><span class="cell-value">{{ a.reason }}</span></div>
        <div class="cell"><span class="cell-label">退款金额</span><span class="cell-value t-orange num">¥{{ a.amount.toFixed(2) }}</span></div>
        <div class="cell"><span class="cell-label">申请时间</span><span class="cell-value num">{{ a.time }}</span></div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.head { display: flex; flex-direction: column; gap: 6px; color: #fff; background: linear-gradient(130deg, #ffa043, var(--c-primary-deep)); }
.head b { font-size: 18px; }
.steps { display: flex; flex-direction: column; gap: 16px; margin: 0; padding: 0 0 0 18px; list-style: none; }
.steps li { position: relative; display: flex; flex-direction: column; gap: 2px; }
.steps li::before { content: ''; position: absolute; left: -18px; top: 5px; width: 9px; height: 9px; border-radius: 50%; background: #c9ced6; }
.steps li:not(:last-child)::after { content: ''; position: absolute; left: -14px; top: 18px; bottom: -14px; width: 1px; background: var(--c-line); }
.steps li.on::before { background: var(--c-primary); box-shadow: 0 0 0 3px var(--c-primary-soft); }
</style>
