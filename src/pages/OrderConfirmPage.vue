<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { products } from '../data.js'

const nav = inject('nav')
const route = useRoute()

const fallback = [
  { id: 1, qty: 1, spec: '标准款 33cm' },
  { id: 2, qty: 2, spec: '香草味 450g' },
]

const lines = computed(() => {
  const raw = typeof route.query.items === 'string' ? route.query.items : ''
  const parsed = raw
    .split(';')
    .map((s) => {
      const [id, qty, spec] = s.split('|')
      return { id: Number(id), qty: Math.max(1, Number(qty) || 1), spec: spec || '标准款' }
    })
    .filter((l) => products.some((p) => p.id === l.id))
  return (parsed.length ? parsed : fallback).map((l) => ({ ...l, p: products.find((p) => p.id === l.id) }))
})

const goodsTotal = computed(() => lines.value.reduce((s, l) => s + l.p.price * l.qty, 0))
const count = computed(() => lines.value.reduce((s, l) => s + l.qty, 0))
const memberOff = computed(() => Math.round(goodsTotal.value * 0.1))
const freight = computed(() => (goodsTotal.value >= 299 ? 0 : 10))
const useCoupon = ref(true)
const couponOff = computed(() => (useCoupon.value && goodsTotal.value >= 199 ? 20 : 0))
const payable = computed(() => goodsTotal.value - memberOff.value - couponOff.value + freight.value)

const delivery = ref('express')
const pay = ref('wechat')
const remark = ref('')

const submit = () => {
  nav.toast('订单提交成功，正在调起支付')
}
</script>

<template>
  <AppScreen title="提交订单" bg="plain">
    <div class="pad stack">
      <section class="card seg-wrap" aria-label="配送方式">
        <div class="seg">
          <button :class="{ on: delivery === 'express' }" @click="delivery = 'express'">快递配送</button>
          <button :class="{ on: delivery === 'pickup' }" @click="delivery = 'pickup'">门店自提</button>
        </div>
      </section>

      <button v-if="delivery === 'express'" class="card addr" @click="nav.toast('选择收货地址')">
        <span class="addr-ico"><Icon name="pin" :size="18" /></span>
        <span class="grow addr-body">
          <span class="row t-14"><b>王妈妈</b><span class="muted num">138****6621</span><span class="tag tag-blue">默认</span></span>
          <span class="t-13 addr-text">上海市静安区南京西路 1266 号恒隆广场 2 座 1801 室</span>
        </span>
        <Icon name="right" :size="16" class="muted" />
      </button>
      <button v-else class="card addr" @click="nav.go('storeList')">
        <span class="addr-ico"><Icon name="home" :size="18" /></span>
        <span class="grow addr-body">
          <b class="t-14">静安运动康复中心</b>
          <span class="t-13 addr-text">静安区南京西路 1266 号恒隆广场 5F · 营业 09:00-21:00</span>
        </span>
        <Icon name="right" :size="16" class="muted" />
      </button>

      <section class="card">
        <div class="shop between">
          <span class="row t-14"><b>了凡乐享官方店</b><span class="tag tag-blue">自营</span></span>
          <span class="t-12 muted">共 {{ count }} 件</span>
        </div>
        <div v-for="l in lines" :key="l.id" class="it">
          <span class="thumb it-img"><img :src="l.p.img" :alt="l.p.name" /></span>
          <div class="grow it-body">
            <b class="t-14 ellipsis">{{ l.p.name }}</b>
            <span class="spec t-12">{{ l.spec }}</span>
            <span class="between">
              <span class="price"><small>¥</small>{{ l.p.price }}</span>
              <span class="t-13 muted num">x{{ l.qty }}</span>
            </span>
          </div>
        </div>
        <div class="cells">
          <div class="cell">
            <span class="cell-label">配送</span>
            <span class="cell-value">{{ delivery === 'express' ? (freight ? '快递 ¥10' : '快递 免运费') : '到店自提' }}</span>
          </div>
          <label class="cell remark">
            <span class="cell-label">备注</span>
            <input v-model="remark" class="grow" maxlength="50" placeholder="选填，请输入留言" />
          </label>
        </div>
      </section>

      <section class="card cells" aria-label="优惠">
        <div class="cell">
          <span class="cell-label row"><Icon name="award" :size="16" class="t-blue" />乐享会员 9 折</span>
          <span class="cell-value t-orange num">-¥{{ memberOff }}</span>
        </div>
        <button class="cell" @click="useCoupon = !useCoupon">
          <span class="cell-label row"><Icon name="ticket" :size="16" class="t-orange" />优惠券</span>
          <span class="cell-value row">
            <span v-if="couponOff" class="t-orange num">满199减20 -¥{{ couponOff }}</span>
            <span v-else class="muted">{{ goodsTotal >= 199 ? '不使用' : '暂无可用' }}</span>
            <Icon name="right" :size="14" class="muted" />
          </span>
        </button>
      </section>

      <section class="card cells" aria-label="支付方式">
        <button class="cell" role="radio" :aria-checked="pay === 'wechat'" @click="pay = 'wechat'">
          <span class="cell-label row"><span class="pay-ico wx"><Icon name="wechat" :size="16" /></span>微信支付</span>
          <span class="check" :class="{ on: pay === 'wechat' }"><Icon name="check" :size="13" :stroke="3" /></span>
        </button>
        <button class="cell" role="radio" :aria-checked="pay === 'balance'" @click="pay = 'balance'">
          <span class="cell-label row"><span class="pay-ico bal"><Icon name="wallet" :size="16" /></span>余额支付<span class="t-12 muted">可用 ¥268</span></span>
          <span class="check" :class="{ on: pay === 'balance' }"><Icon name="check" :size="13" :stroke="3" /></span>
        </button>
      </section>

      <section class="card card-pad sum stack">
        <div class="between t-13"><span class="muted">商品金额</span><span class="num">¥{{ goodsTotal }}</span></div>
        <div class="between t-13"><span class="muted">会员折扣</span><span class="num t-orange">-¥{{ memberOff }}</span></div>
        <div class="between t-13"><span class="muted">优惠券</span><span class="num t-orange">-¥{{ couponOff }}</span></div>
        <div class="between t-13"><span class="muted">运费</span><span class="num">¥{{ delivery === 'express' ? freight : 0 }}</span></div>
      </section>
    </div>

    <template #footer>
      <span class="grow total">
        <span class="t-13">实付</span>
        <span class="price"><small>¥</small>{{ delivery === 'express' ? payable : payable - freight }}</span>
      </span>
      <button class="btn btn-primary" @click="submit">提交订单</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.seg-wrap { padding: 6px; }
.seg-wrap .seg { width: 100%; }
.seg-wrap .seg button { flex: 1; }
.addr { display: flex; align-items: center; gap: 12px; width: 100%; padding: 14px; text-align: left; }
.addr-ico { display: grid; place-items: center; flex: none; width: 36px; height: 36px; color: #fff; background: linear-gradient(135deg, var(--c-primary), var(--c-primary-deep)); border-radius: 12px; }
.addr-body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.addr-text { color: #4a5263; line-height: 1.5; }
.shop { padding: 14px 14px 4px; }
.it { display: flex; align-items: center; gap: 10px; padding: 12px 14px; }
.it-img { width: 76px; height: 76px; }
.it-body { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; min-width: 0; }
.it-body .between { width: 100%; }
.spec { padding: 2px 8px; color: #6b7383; background: #f2f4f7; border-radius: 6px; }
.cell { width: 100%; }
.cell-label { flex: none; gap: 6px; white-space: nowrap; }
.cell-value { margin-left: auto; text-align: right; }
.cells :deep(svg) { flex: none; }
.remark input { min-width: 0; font-size: 13px; text-align: right; background: none; border: 0; outline: none; }
.pay-ico { display: grid; place-items: center; width: 24px; height: 24px; color: #fff; border-radius: 8px; }
.pay-ico.wx { background: #22b35e; }
.pay-ico.bal { background: var(--c-blue, #185eaf); }
.sum { gap: 10px; }
.total { display: flex; align-items: baseline; justify-content: flex-end; gap: 4px; }
.total .price { font-size: 22px; }
</style>
