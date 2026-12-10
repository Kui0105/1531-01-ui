<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const route = useRoute()
const types = ['评估订单', '服务订单', '商品订单']
const statuses = ['全部', '待付款', '待服务', '服务中', '已完成', '已取消']
const type = ref(types.includes(route.query.type) ? route.query.type : '服务订单')
const status = ref('全部')

const orders = ref([
  { no: 'SV2026110401', date: '2026-11-04', status: '待付款', name: '颈肩腰放松疗程', desc: '45 分钟 · 到店康复', price: 268, left: '14:19', type: '服务订单', sid: 5, img: '/assets/service-back.png' },
  { no: 'SV2026110402', date: '2026-11-03', status: '待服务', name: '筋膜放松体验卡', desc: '3 次卡 · 待服务', price: 699, type: '服务订单', sid: 5, img: '/assets/cat-relax.png' },
  { no: 'SV2026110403', date: '2026-11-02', status: '服务中', name: '膝关节运动康复', desc: '50 分钟 · 购买 3 份', price: 984, type: '服务订单', sid: 4, img: '/assets/service-knee.png' },
  { no: 'SV2026110404', date: '2026-10-29', status: '已完成', name: '膝关节运动康复', desc: '50 分钟 · 林教练', price: 328, type: '服务订单', sid: 4, img: '/assets/service-knee.png' },
  { no: 'SV2026110406', date: '2026-10-25', status: '已取消', name: '膝关节运动康复', desc: '50 分钟 · 到店康复', price: 328, type: '服务订单', sid: 4, img: '/assets/service-knee.png' },
  { no: 'EV2026110405', date: '2026-11-04', status: '待服务', name: '运动损伤精准评估', desc: '60 分钟 · 专业评估', price: 398, type: '评估订单', sid: 2, img: '/assets/service-injury.png' },
  { no: 'EV2026110403', date: '2026-11-02', status: '服务中', name: '青少年儿童营养评估', desc: '45 分钟 · 专业评估', price: 298, type: '评估订单', sid: 3, img: '/assets/service-nutrition.png' },
  { no: 'EV2026110401', date: '2026-11-01', status: '已完成', name: '青少年运动脑科学评估', desc: '90 分钟 · 专业评估', price: 598, type: '评估订单', sid: 1, img: '/assets/service-brain.png' },
  { no: 'GD2026110401', date: '2026-11-04', status: '待付款', name: '深层肌肉放松泡沫轴', desc: '标准款 33cm × 1', price: 129, left: '28:40', type: '商品订单', pid: 1, img: '/assets/product-roller.png' },
  { no: 'GD2026103002', date: '2026-10-30', status: '已完成', name: '弹力阻力带三件套', desc: '轻 / 中 / 重 × 2', price: 138, type: '商品订单', pid: 3, img: '/assets/product-band.png' },
])

const list = computed(() =>
  orders.value.filter((o) => o.type === type.value && (status.value === '全部' || o.status === status.value)),
)

const tone = { 待付款: 't-orange', 待服务: 't-blue', 服务中: 't-blue', 已完成: 'muted', 已取消: 'muted' }
const isAssess = (o) => o.type === '评估订单'

function open(o) {
  if (o.type === '商品订单') return nav.go('productDetail', { id: o.pid })
  nav.go('orderDetail', { id: o.sid, no: o.no, kind: isAssess(o) ? 'assess' : 'service' })
}
function startService(o) {
  nav.go('booking', { id: o.sid, no: o.no, kind: isAssess(o) ? 'assess' : 'service', mode: 'now' })
}
function book(o) {
  nav.go('booking', { id: o.sid, no: o.no, kind: isAssess(o) ? 'assess' : 'service' })
}
function cancel(o) {
  o.status = '已取消'
  nav.toast('订单已取消')
}
function pay(o) {
  o.status = o.type === '商品订单' ? '已完成' : '待服务'
  o.left = ''
  nav.toast('支付成功')
}
</script>

<template>
  <AppScreen title="我的订单">
    <div class="seg" role="tablist" aria-label="订单类型">
      <button v-for="t in types" :key="t" role="tab" :aria-selected="type === t" :class="{ on: type === t }" @click="type = t">{{ t }}</button>
    </div>
    <div class="chips pad filters" role="tablist" aria-label="订单状态">
      <button v-for="s in statuses" :key="s" class="chip" :class="{ 'on-blue': status === s }" @click="status = s">{{ s }}</button>
    </div>

    <div class="pad stack">
      <article v-for="o in list" :key="o.no" class="card card-pad order">
        <button class="head between" @click="open(o)">
          <span class="t-12 muted num">{{ o.no }} · {{ o.date }}</span>
          <b class="t-13" :class="tone[o.status]">{{ o.status }}</b>
        </button>
        <button class="body" @click="open(o)">
          <span class="thumb cover"><img :src="o.img" :alt="o.name" /></span>
          <span class="grow info">
            <b class="t-14 ellipsis">{{ o.name }}</b>
            <span class="t-12 muted">{{ o.desc }}</span>
            <span class="tag-mini">{{ o.type === '商品订单' ? '商品' : isAssess(o) ? '评估' : '服务' }}</span>
          </span>
          <span class="price"><small>¥</small>{{ o.price }}</span>
        </button>
        <p class="t-12 muted sum">
          实付 <b class="num">¥{{ o.price }}</b>
          <template v-if="o.left"> · 付款剩余 <span class="t-orange num">{{ o.left }}</span></template>
        </p>
        <div class="acts">
          <template v-if="o.status === '待付款'">
            <button class="btn btn-line btn-sm" @click="cancel(o)">取消订单</button>
            <button class="btn btn-primary btn-sm" @click="pay(o)">立即支付</button>
          </template>
          <template v-else-if="o.status === '待服务' || o.status === '服务中'">
            <button v-if="o.status === '待服务'" class="btn btn-line btn-sm" @click="cancel(o)">取消订单</button>
            <button v-else class="btn btn-line btn-sm" @click="nav.go('afterSale', { no: o.no })">申请售后</button>
            <button class="btn btn-ghost btn-sm" @click="book(o)">{{ isAssess(o) ? '预约评估' : '预约服务' }}</button>
            <button class="btn btn-primary btn-sm" @click="startService(o)">{{ isAssess(o) ? '立即评估' : '立即服务' }}</button>
          </template>
          <template v-else-if="o.status === '已完成'">
            <button v-if="isAssess(o)" class="btn btn-line btn-sm" @click="nav.go('assessmentReport')">查看报告</button>
            <button class="btn btn-ghost btn-sm" @click="nav.go('reviewForm', { name: o.name })">{{ o.type === '商品订单' ? '评价商品' : '评价服务' }}</button>
          </template>
          <button v-else class="btn btn-line btn-sm" @click="o.type === '商品订单' ? nav.go('productDetail', { id: o.pid }) : nav.go('serviceDetail', { id: o.sid })">再次购买</button>
        </div>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">暂无相关订单</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.filters { padding-top: 6px; padding-bottom: 14px; }
.order { display: flex; flex-direction: column; gap: 10px; }
.head { width: 100%; text-align: left; }
.body { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; }
.cover { flex: none; width: 72px; height: 72px; border-radius: 14px; }
.info { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0; }
.info b { max-width: 100%; }
.tag-mini { padding: 0 6px; font-size: 11px; line-height: 18px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 6px; }
.sum { margin: 0; text-align: right; }
.sum b { color: var(--c-ink); }
.acts { display: flex; justify-content: flex-end; gap: 8px; padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
</style>
