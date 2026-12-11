<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { products, stores } from '../data.js'
import { addressBook, checkout, coupons, POINTS_BALANCE, POINTS_PER_YUAN } from '../checkout.js'
import { orders } from '../orders.js'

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

const address = computed(
  () => addressBook.value.find((a) => a.id === checkout.addressId) || addressBook.value.find((a) => a.def) || addressBook.value[0],
)
const pickupStore = computed(() => stores.find((s) => s.id === checkout.storeId) || stores[0])

const goodsTotal = computed(() => lines.value.reduce((s, l) => s + l.p.price * l.qty, 0))
const count = computed(() => lines.value.reduce((s, l) => s + l.qty, 0))
const memberOff = computed(() => Math.round(goodsTotal.value * 0.1))
const freight = computed(() => (checkout.delivery === 'express' && goodsTotal.value < 299 ? 10 : 0))

const usable = (c) => goodsTotal.value >= c.min
const sortedCoupons = computed(() =>
  [...coupons].sort((a, b) => Number(usable(b)) - Number(usable(a)) || b.off - a.off),
)
const usableCount = computed(() => coupons.filter(usable).length)
const bestCoupon = computed(() => sortedCoupons.value.find(usable) || null)
const coupon = computed(() => {
  if (checkout.couponId === undefined) return bestCoupon.value
  const c = coupons.find((x) => x.id === checkout.couponId)
  return c && usable(c) ? c : null
})
const couponOff = computed(() => coupon.value?.off || 0)

const afterDiscount = computed(() => goodsTotal.value - memberOff.value - couponOff.value)
const pointsMaxYuan = computed(() => Math.min(Math.floor(POINTS_BALANCE / POINTS_PER_YUAN), Math.floor(afterDiscount.value * 0.1)))
const pointsOff = computed(() => (checkout.usePoints ? pointsMaxYuan.value : 0))
const payable = computed(() => afterDiscount.value - pointsOff.value + freight.value)

const couponSheet = ref(false)
const draftCoupon = ref(null)
function openCoupons() {
  draftCoupon.value = coupon.value?.id ?? 0
  couponSheet.value = true
}
function confirmCoupon() {
  checkout.couponId = draftCoupon.value
  couponSheet.value = false
}

const submit = () => {
  if (checkout.delivery === 'pickup') {
    if (!checkout.pickupName) return nav.toast('请填写提货人姓名')
    if (!/^1\d{10}$/.test(checkout.pickupPhone)) return nav.toast('请填写正确的手机号')
  } else if (!address.value) {
    return nav.toast('请选择收货地址')
  }
  const first = lines.value[0]
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  orders.unshift({
    no: `GD${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`,
    type: '商品订单',
    status: checkout.delivery === 'pickup' ? '待收货' : '待发货',
    name: lines.value.length > 1 ? `${first.p.name} 等 ${count.value} 件` : first.p.name,
    desc: lines.value.map((l) => `${l.spec} × ${l.qty}`).join('；'),
    price: payable.value,
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    pid: first.p.id,
    img: first.p.img,
  })
  nav.toast('支付成功')
  nav.replace('orders', { type: '商品订单' })
}
</script>

<template>
  <AppScreen title="提交订单" bg="plain">
    <template #overlay>
      <div v-if="couponSheet" class="mask" @click.self="couponSheet = false">
        <div class="sheet" role="dialog" aria-label="选择优惠券">
          <div class="between">
            <b class="t-16">选择优惠券</b>
            <button aria-label="关闭" @click="couponSheet = false"><Icon name="close" :size="18" /></button>
          </div>
          <p class="t-12 muted">可用 {{ usableCount }} 张 · 每笔订单限用 1 张</p>
          <div class="cp-list">
            <button
              v-for="c in sortedCoupons"
              :key="c.id"
              class="cp"
              :class="{ on: draftCoupon === c.id, off: !usable(c) }"
              :disabled="!usable(c)"
              :aria-pressed="draftCoupon === c.id"
              @click="draftCoupon = c.id"
            >
              <span class="cp-amt">
                <span class="num"><small>¥</small>{{ c.off }}</span>
                <small>{{ c.min ? `满${c.min}可用` : '无门槛' }}</small>
              </span>
              <span class="grow cp-body">
                <b class="t-14">{{ c.name }}</b>
                <small class="t-12 muted num">有效期至 {{ c.exp }}</small>
                <small v-if="!usable(c)" class="t-12 cp-gap">还差 ¥{{ c.min - goodsTotal }} 可用</small>
              </span>
              <span class="cp-radio" aria-hidden="true"><Icon v-if="draftCoupon === c.id" name="check" :size="12" /></span>
            </button>
          </div>
          <div class="sheet-foot">
            <button class="btn btn-ghost" @click="draftCoupon = 0">不使用优惠券</button>
            <button class="btn btn-primary grow" @click="confirmCoupon">确定</button>
          </div>
        </div>
      </div>
    </template>

    <div class="pad stack">
      <section class="card card-pad dv" aria-label="配送方式">
        <div class="between">
          <b class="t-14">配送方式</b>
          <span class="t-12 muted">{{ checkout.delivery === 'pickup' ? '到店自提' : '配送到家' }}</span>
        </div>
        <div class="dv-opts" role="group" aria-label="配送方式">
          <button :class="{ on: checkout.delivery === 'express' }" :aria-pressed="checkout.delivery === 'express'" @click="checkout.delivery = 'express'">快递配送</button>
          <button :class="{ on: checkout.delivery === 'pickup' }" :aria-pressed="checkout.delivery === 'pickup'" @click="checkout.delivery = 'pickup'">门店自提</button>
        </div>

        <template v-if="checkout.delivery === 'pickup'">
          <button class="pk-store" @click="nav.go('storeList', { pick: '1' })">
            <span class="grow pk-copy">
              <small class="t-12 muted">自提门店</small>
              <b class="t-14">{{ pickupStore.name }}</b>
              <small class="t-12 muted ellipsis">{{ pickupStore.addr }}</small>
            </span>
            <span class="t-12 t-blue pk-change">更换<Icon name="right" :size="14" /></span>
          </button>
          <div class="pk-fields">
            <label class="pk-field">
              <span class="t-12 muted">提货人</span>
              <input v-model.trim="checkout.pickupName" maxlength="20" placeholder="填写提货人姓名" />
            </label>
            <label class="pk-field">
              <span class="t-12 muted">联系方式</span>
              <input v-model.trim="checkout.pickupPhone" type="tel" inputmode="numeric" maxlength="11" placeholder="填写手机号" />
            </label>
          </div>
        </template>
        <template v-else>
          <label class="split">
            <input v-model="checkout.splitService" type="checkbox" />
            <span class="grow split-copy">
              <b class="t-14">分装服务</b>
              <small class="t-12 muted">选择后按商品分装发货</small>
            </span>
            <span class="t-13" :class="checkout.splitService ? 't-orange' : 'muted'">{{ checkout.splitService ? '是' : '否' }}</span>
          </label>
          <p class="split-note t-12">选择分装服务后，商品拆分包装不支持售后。</p>
        </template>
      </section>

      <button v-if="checkout.delivery === 'express'" class="card addr" @click="nav.go('addresses', { pick: '1' })">
        <span class="addr-ico"><Icon name="pin" :size="16" /></span>
        <span v-if="address" class="grow addr-body">
          <b class="t-14">{{ address.name }} <span class="num">{{ address.phone }}</span></b>
          <span class="t-13 addr-text">{{ address.prov }}{{ address.city === address.prov ? '' : address.city }}{{ address.dist }} {{ address.addr }}</span>
        </span>
        <span v-else class="grow t-14 muted">请选择收货地址</span>
        <span class="t-13 t-blue addr-change">更换<Icon name="right" :size="14" /></span>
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
            <span class="cell-value">{{ checkout.delivery === 'express' ? (freight ? '快递 ¥10' : '快递 免运费') : '到店自提' }}</span>
          </div>
          <label class="cell remark">
            <span class="cell-label">备注</span>
            <input v-model="checkout.remark" class="grow" maxlength="50" placeholder="选填，请输入留言" />
          </label>
        </div>
      </section>

      <section class="card cells" aria-label="优惠">
        <div class="cell">
          <span class="cell-label row"><Icon name="award" :size="16" class="t-blue" />乐享会员 9 折</span>
          <span class="cell-value t-orange num">-¥{{ memberOff }}</span>
        </div>
        <button class="cell" @click="openCoupons">
          <span class="cell-label row"><Icon name="ticket" :size="16" class="t-orange" />优惠券</span>
          <span class="cell-value row">
            <span v-if="coupon" class="t-orange num">{{ coupon.name }} -¥{{ couponOff }}</span>
            <span v-else class="muted">{{ usableCount ? `${usableCount} 张可用` : '暂无可用' }}</span>
            <Icon name="right" :size="14" class="muted" />
          </span>
        </button>
        <label class="cell pts">
          <span class="cell-label row"><Icon name="star" :size="16" class="t-orange" />积分抵扣</span>
          <span class="cell-value pts-copy">
            <span class="t-12 muted num">共 {{ POINTS_BALANCE }} 积分，可用 {{ pointsMaxYuan * POINTS_PER_YUAN }} 积分</span>
            <span class="t-13 num" :class="checkout.usePoints ? 't-orange' : ''">抵 ¥{{ pointsMaxYuan }}</span>
          </span>
          <input v-model="checkout.usePoints" type="checkbox" class="switch" :disabled="!pointsMaxYuan" aria-label="使用积分抵扣" />
        </label>
      </section>

      <section class="card card-pad sum stack">
        <div class="between t-13"><span class="muted">商品金额</span><span class="num">¥{{ goodsTotal }}</span></div>
        <div class="between t-13"><span class="muted">会员折扣</span><span class="num t-orange">-¥{{ memberOff }}</span></div>
        <div class="between t-13"><span class="muted">优惠券</span><span class="num t-orange">-¥{{ couponOff }}</span></div>
        <div class="between t-13"><span class="muted">积分抵扣</span><span class="num t-orange">-¥{{ pointsOff }}</span></div>
        <div class="between t-13"><span class="muted">运费</span><span class="num">¥{{ freight }}</span></div>
      </section>
    </div>

    <template #footer>
      <span class="grow total">
        <span class="t-13">实付</span>
        <span class="price"><small>¥</small>{{ payable }}</span>
      </span>
      <button class="btn btn-primary" @click="submit">提交订单</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.dv { display: flex; flex-direction: column; gap: 12px; }
.dv-opts { display: flex; gap: 10px; }
.dv-opts button { flex: 1; height: 40px; font-size: 14px; color: #4a5263; background: #f5f7fa; border-radius: 12px; box-shadow: inset 0 0 0 1px transparent; }
.dv-opts button.on { font-weight: 600; color: var(--c-primary-deep); background: #fff5ec; box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.pk-store { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px; text-align: left; background: #f8f9fb; border-radius: 12px; }
.pk-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.pk-change { display: flex; flex: none; align-items: center; gap: 2px; }
.pk-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.pk-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.pk-field input { width: 100%; height: 40px; padding: 0 12px; font-size: 14px; background: #f8f9fb; border: 0; border-radius: 10px; outline: none; }
.pk-field input:focus { box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.split { display: flex; align-items: center; gap: 10px; padding: 12px; background: #f8f9fb; border-radius: 12px; }
.split input { flex: none; width: 18px; height: 18px; accent-color: var(--c-primary); }
.split-copy { display: flex; flex-direction: column; gap: 2px; }
.split-note { margin: -4px 2px 0; color: #c2660a; line-height: 1.5; }
.addr { display: flex; align-items: center; gap: 12px; width: 100%; padding: 14px; text-align: left; }
.addr-ico { display: grid; flex: none; place-items: center; width: 32px; height: 32px; color: var(--c-primary); background: var(--c-primary-soft); border-radius: 50%; }
.addr-body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.addr-text { color: #4a5263; line-height: 1.5; }
.addr-change { display: flex; flex: none; align-items: center; gap: 2px; }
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
.pts { gap: 10px; }
.pts-copy { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; min-width: 0; }
.switch { appearance: none; position: relative; flex: none; width: 40px; height: 24px; margin: 0; background: #dfe3ea; border-radius: 12px; transition: background 0.2s; cursor: pointer; }
.switch::after { content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; background: #fff; border-radius: 50%; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2); transition: transform 0.2s; }
.switch:checked { background: var(--c-primary); }
.switch:checked::after { transform: translateX(16px); }
.switch:disabled { opacity: 0.5; cursor: not-allowed; }
.sum { gap: 10px; }
.total { display: flex; align-items: baseline; justify-content: flex-end; gap: 4px; }
.total .price { font-size: 22px; }

.mask { position: absolute; inset: 0; z-index: 40; display: flex; align-items: flex-end; background: rgba(15, 25, 40, 0.45); }
.sheet { display: flex; flex-direction: column; gap: 10px; width: 100%; max-height: 78%; padding: 18px 16px 30px; background: #fff; border-radius: 22px 22px 0 0; }
.cp-list { display: flex; flex-direction: column; gap: 10px; padding: 2px; margin: 0 -2px; overflow-y: auto; }
.cp { display: flex; flex: none; align-items: center; gap: 12px; width: 100%; padding: 12px; text-align: left; background: #fff8f1; border-radius: 14px; box-shadow: inset 0 0 0 1px #ffe2c6; }
.cp.on { box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.cp.off { background: #f6f7f9; box-shadow: inset 0 0 0 1px #eceef2; cursor: not-allowed; }
.cp-amt { display: flex; flex: none; flex-direction: column; align-items: center; gap: 2px; width: 72px; color: var(--c-primary-deep); }
.cp-amt .num { font-size: 22px; font-weight: 700; }
.cp-amt .num small { font-size: 12px; }
.cp-amt > small { font-size: 11px; }
.cp.off .cp-amt { color: #a3aab6; }
.cp-body { display: flex; flex-direction: column; gap: 3px; min-width: 0; padding-left: 12px; box-shadow: inset 1px 0 0 #ffd9b4; }
.cp.off .cp-body { box-shadow: inset 1px 0 0 #e3e6eb; }
.cp-gap { color: #c2660a; }
.cp-radio { display: grid; flex: none; place-items: center; width: 20px; height: 20px; color: #fff; border-radius: 50%; box-shadow: inset 0 0 0 1.5px #cfd4dc; }
.cp.on .cp-radio { background: var(--c-primary); box-shadow: none; }
.cp.off .cp-radio { visibility: hidden; }
.sheet-foot { display: flex; gap: 10px; padding-top: 4px; }
</style>
