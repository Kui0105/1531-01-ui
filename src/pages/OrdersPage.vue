<script setup>
import { computed, inject, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { orders, orderTypes, paidStatus, statusesByType } from '../orders.js'

const nav = inject('nav')
const route = useRoute()
const type = ref(orderTypes.includes(route.query.type) ? route.query.type : '服务订单')
const statuses = computed(() => statusesByType[type.value])
const status = ref(statuses.value.includes(route.query.status) ? route.query.status : '全部')
watch(type, () => (status.value = '全部'))

const list = computed(() =>
  orders.filter((o) => o.type === type.value && (status.value === '全部' || o.status === status.value)),
)

const tone = {
  待付款: 't-orange',
  售后中: 't-orange',
  待评估: 't-blue',
  待服务: 't-blue',
  待发货: 't-blue',
  待收货: 't-blue',
  服务中: 't-blue',
  已完成: 'muted',
  已取消: 'muted',
}
const isAssess = (o) => o.type === '评估订单'
const isGoods = (o) => o.type === '商品订单'
const kind = (o) => (isAssess(o) ? 'assess' : 'service')

function open(o) {
  if (isGoods(o)) return nav.go('productDetail', { id: o.pid })
  nav.go('orderDetail', { id: o.sid, no: o.no, kind: kind(o) })
}
const book = (o) => nav.go('booking', { id: o.sid, no: o.no, kind: kind(o) })
const startNow = (o) => nav.go('booking', { id: o.sid, no: o.no, kind: kind(o), mode: 'now' })
const rebuy = (o) => (isGoods(o) ? nav.go('productDetail', { id: o.pid }) : nav.go('serviceDetail', { id: o.sid }))

function cancel(o) {
  o.status = '已取消'
  o.left = ''
  nav.toast('订单已取消')
}
function pay(o) {
  o.status = paidStatus[o.type]
  o.left = ''
  nav.toast('支付成功')
}
function confirmReceived(o) {
  o.status = '已完成'
  nav.toast('已确认收货')
}
function logistics(o) {
  nav.toast(o.status === '待发货' ? '商家正在备货，暂无物流信息' : '顺丰速运 SF1428 · 运输中')
}
</script>

<template>
  <AppScreen title="我的订单">
    <div class="seg" role="tablist" aria-label="订单类型">
      <button v-for="t in orderTypes" :key="t" role="tab" :aria-selected="type === t" :class="{ on: type === t }" @click="type = t">{{ t }}</button>
    </div>
    <div class="chips pad filters" role="tablist" aria-label="订单状态">
      <button v-for="s in statuses" :key="s" role="tab" :aria-selected="status === s" class="chip" :class="{ 'on-blue': status === s }" @click="status = s">{{ s }}</button>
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
          </span>
          <span class="price"><small>¥</small>{{ o.price }}</span>
        </button>
        <div class="foot">
          <p class="t-12 muted sum">
            实付 <b class="num">¥{{ o.price }}</b>
            <template v-if="o.left"> · 剩余 <span class="t-orange num">{{ o.left }}</span></template>
          </p>
          <div class="acts">
            <template v-if="o.status === '待付款'">
              <button class="btn btn-line btn-sm" @click="cancel(o)">取消订单</button>
              <button class="btn btn-primary btn-sm" @click="pay(o)">立即支付</button>
            </template>
            <template v-else-if="o.status === '待评估' || o.status === '待服务'">
              <button class="btn btn-ghost btn-sm" @click="book(o)">{{ isAssess(o) ? '预约评估' : '预约服务' }}</button>
              <button class="btn btn-primary btn-sm" @click="startNow(o)">{{ isAssess(o) ? '立即评估' : '立即服务' }}</button>
            </template>
            <template v-else-if="o.status === '待发货' || o.status === '待收货'">
              <button class="btn btn-line btn-sm" @click="logistics(o)">查看物流</button>
              <button v-if="o.status === '待收货'" class="btn btn-primary btn-sm" @click="confirmReceived(o)">确认收货</button>
            </template>
            <template v-else-if="o.status === '服务中' && !isAssess(o)">
              <button class="btn btn-line btn-sm" @click="nav.go('myBookings')">查看预约</button>
              <button class="btn btn-ghost btn-sm" @click="nav.go('rehabRecord')">查看档案</button>
            </template>
            <template v-else-if="o.status === '已完成'">
              <template v-if="isGoods(o)">
                <button class="btn btn-line btn-sm" @click="nav.go('afterSale', { no: o.no })">申请售后</button>
                <button class="btn btn-ghost btn-sm" @click="rebuy(o)">再次购买</button>
              </template>
              <template v-else>
                <button v-if="!isAssess(o)" class="btn btn-line btn-sm" @click="nav.go('rehabRecord')">查看档案</button>
                <button class="btn btn-ghost btn-sm" @click="nav.go('reviewForm', { name: o.name })">评价服务</button>
              </template>
            </template>
            <button v-else-if="o.status === '售后中'" class="btn btn-line btn-sm" @click="nav.go('afterSaleDetail', { no: o.no })">售后详情</button>
            <button v-else-if="o.status === '已取消'" class="btn btn-line btn-sm" @click="rebuy(o)">再次购买</button>
          </div>
        </div>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">当前状态暂无订单</p>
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
.foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.sum { margin: 0; white-space: nowrap; }
.sum b { color: var(--c-ink); }
.acts { display: flex; justify-content: flex-end; gap: 8px; }
.acts:empty { display: none; }
.empty { padding: 60px 0; text-align: center; }
</style>
