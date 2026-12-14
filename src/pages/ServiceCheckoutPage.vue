<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { services } from '../data.js'
import { orders, paidStatus } from '../orders.js'

const nav = inject('nav')
const route = useRoute()
const s = computed(() => services.find((x) => x.id === Number(route.query.id)) || services[3])
const qty = ref(1)
const unit = computed(() => s.value.price)
const member = 5
const coupons = [
  { id: 0, t: '不使用优惠券', v: 0 },
  { id: 1, t: '新人服务满减券 · 满 ¥100 减 ¥50', v: 50 },
]
const coupon = ref(coupons[0])
const showCoupon = ref(false)
const usePoints = ref(false)
const agree = ref(false)

const subtotal = computed(() => unit.value * qty.value)
const pointsOff = computed(() => (usePoints.value ? 10 : 0))
const total = computed(() => Math.max(subtotal.value - member - coupon.value.v - pointsOff.value, 0))

function pay() {
  if (!agree.value) return nav.toast('请先阅读并同意《康复须知》')
  const type = s.value.tag === '评估' ? '评估订单' : '服务订单'
  const status = paidStatus[type]
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  orders.unshift({
    no: `${type === '评估订单' ? 'EV' : 'SO'}${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`,
    type,
    status,
    name: s.value.name,
    desc: `${s.value.time.replace('分钟', ' 分钟')} · ${s.value.sub}`,
    price: Number(total.value.toFixed(2)),
    quantity: qty.value,
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    sid: s.value.id,
    img: s.value.img,
  })
  nav.toast(type === '评估订单' ? '支付成功，可在评估订单中预约评估' : '支付成功，可在服务订单中预约服务')
  setTimeout(() => nav.replace('orders', { type, status }), 700)
}
</script>

<template>
  <AppScreen title="服务订单提交">
    <template #footer>
      <span class="grow t-13">应付金额 <b class="price"><small>¥</small>{{ total.toFixed(2) }}</b></span>
      <button class="btn btn-primary" @click="pay">立即支付</button>
    </template>
    <template #overlay>
      <div v-if="showCoupon" class="mask" @click.self="showCoupon = false">
        <div class="sheet" role="dialog" aria-label="选择优惠券">
          <div class="between"><b>选择优惠券</b><button aria-label="关闭" @click="showCoupon = false"><Icon name="close" :size="18" /></button></div>
          <button v-for="c in coupons" :key="c.id" class="opt" @click="coupon = c; showCoupon = false">
            <span class="grow">{{ c.t }}</span>
            <span class="check" :class="{ on: coupon.id === c.id }"><Icon name="check" :size="12" :stroke="3" /></span>
          </button>
        </div>
      </div>
    </template>

    <div class="pad stack">
      <button class="card card-pad store" @click="nav.go('storeList')">
        <span class="ico"><Icon name="pin" :size="18" /></span>
        <span class="grow">
          <b class="t-14">静安运动康复中心</b>
          <span class="t-12 muted block">上海市静安区南京西路 1288 号</span>
        </span>
        <span class="t-12 muted row" style="gap: 2px">更换<Icon name="right" :size="12" /></span>
      </button>

      <section class="card card-pad item">
        <span class="thumb cover"><img :src="s.img" :alt="s.name" /></span>
        <div class="grow item-body">
          <b class="t-14">{{ s.name }}</b>
          <span class="t-12 muted block">{{ s.time }} · {{ s.tag }} · 购买后预约</span>
          <span class="price"><small>¥</small>{{ unit }}</span>
        </div>
        <div class="stepper">
          <button aria-label="减少数量" :disabled="qty <= 1" @click="qty--"><Icon name="minus" :size="14" /></button>
          <span class="num">{{ qty }}</span>
          <button aria-label="增加数量" @click="qty++"><Icon name="plus" :size="14" /></button>
        </div>
      </section>

      <section class="card cells">
        <button class="cell" @click="showCoupon = true">
          <span class="cell-label">优惠券</span>
          <span class="cell-value" :class="coupon.v ? 't-orange' : 'muted'">{{ coupon.v ? `−¥${coupon.v}` : '选择优惠券' }}</span>
          <Icon name="right" :size="14" />
        </button>
        <label class="cell">
          <span class="cell-label">积分抵扣</span>
          <span class="cell-value muted">可抵扣 ¥10</span>
          <input v-model="usePoints" type="checkbox" class="switch" />
        </label>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">订单金额</span><span class="cell-value num r">¥{{ subtotal.toFixed(2) }}</span></div>
        <div class="cell"><span class="cell-label">会员折扣</span><span class="cell-value num r">−¥{{ member.toFixed(2) }}</span></div>
        <div class="cell"><span class="cell-label">优惠券优惠</span><span class="cell-value num r">−¥{{ coupon.v.toFixed(2) }}</span></div>
        <div class="cell"><span class="cell-label">积分抵扣</span><span class="cell-value num r">−¥{{ pointsOff.toFixed(2) }}</span></div>
        <div class="cell"><span class="cell-label">应付金额</span><span class="cell-value r price"><small>¥</small>{{ total.toFixed(2) }}</span></div>
      </section>

      <label class="agree t-12 muted">
        <input v-model="agree" type="checkbox" />
        我已阅读并同意 <button class="t-blue" @click.prevent="nav.go('userAgreement')">《康复须知》</button>
      </label>
    </div>
  </AppScreen>
</template>

<style scoped>
.store, .item { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; }
.ico { display: grid; place-items: center; width: 36px; height: 36px; color: #fff; background: var(--c-primary); border-radius: 12px; }
.block { display: block; margin: 4px 0; }
.cover { flex: none; width: 76px; height: 76px; overflow: hidden; border-radius: 12px; }
.cover img { width: 100%; height: 100%; object-fit: cover; }
.item-body { min-width: 0; }
.stepper { display: flex; align-items: center; gap: 10px; }
.stepper button { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; box-shadow: inset 0 0 0 1px #e2e6ec; }
.stepper button:disabled { opacity: 0.4; }
.r { text-align: right; }
.switch { width: 18px; height: 18px; accent-color: var(--c-primary); }
.agree { display: flex; align-items: center; gap: 6px; padding: 0 4px; }
.agree input { accent-color: var(--c-primary); }
.mask { position: absolute; inset: 0; z-index: 40; display: flex; align-items: flex-end; background: rgba(15, 25, 40, 0.45); }
.sheet { display: flex; flex-direction: column; gap: 6px; width: 100%; padding: 18px 16px 34px; background: #fff; border-radius: 22px 22px 0 0; }
.opt { display: flex; align-items: center; gap: 10px; min-height: 52px; font-size: 14px; text-align: left; box-shadow: inset 0 -1px 0 var(--c-line); }
</style>
