<script setup>
import { computed, inject, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { orders, orderTypes, statusesByType } from '../orders.js'
import { orderActions, useOrderActions } from '../orderActions.js'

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
const { pendingCancel, pendingReceive, run, confirmCancel, confirmReceive, cancelMessage, kind } = useOrderActions(nav)
const open = (o) => nav.go('orderDetail', { no: o.no, id: o.sid, kind: kind(o) })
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
            <button v-for="a in orderActions(o)" :key="a.key" class="btn btn-sm" :class="'btn-' + a.style" @click="run(o, a.key)">{{ a.label }}</button>
          </div>
        </div>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">当前状态暂无订单</p>
    </div>

    <ConfirmDialog
      :open="!!pendingCancel"
      title="确认取消订单？"
      :message="cancelMessage(pendingCancel)"
      confirm-text="确认取消"
      cancel-text="再想想"
      danger
      @confirm="confirmCancel"
      @cancel="pendingCancel = null"
    />
    <ConfirmDialog
      :open="!!pendingReceive"
      title="确认收货？"
      message="请确认已收到商品且商品完好，确认后订单将完成。"
      confirm-text="确认收货"
      cancel-text="再想想"
      @confirm="confirmReceive"
      @cancel="pendingReceive = null"
    />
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
.foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.acts { margin-left: auto; }
.sum { margin: 0; white-space: nowrap; }
.sum b { color: var(--c-ink); }
.acts { display: flex; justify-content: flex-end; gap: 8px; }
.acts:empty { display: none; }
.empty { padding: 60px 0; text-align: center; }
</style>
