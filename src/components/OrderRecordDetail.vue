<script setup>
import { computed, inject } from 'vue'
import AppScreen from './AppScreen.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import Icon from './Icon.vue'
import { orderActions, useOrderActions } from '../orderActions.js'
import { logisticsOf } from '../orders.js'

const props = defineProps({ order: { type: Object, required: true } })
const nav = inject('nav')
const { pendingCancel, run, confirmCancel, cancelMessage } = useOrderActions(nav)

const o = computed(() => props.order)
const goods = computed(() => o.value.type === '商品订单')
const unpaid = computed(() => o.value.status === '待付款')
const actions = computed(() => orderActions(o.value, true))

const hints = {
  待付款: '请尽快完成支付，超时订单将自动取消',
  待发货: '商家正在备货，发货后可查看物流',
  待收货: '商品运输中，请注意查收',
  待评估: '请预约评估或到店立即评估',
  待服务: '请预约服务或到店立即服务',
  服务中: '服务进行中，可继续预约剩余次数',
  已完成: '订单已完成，感谢您的信任',
  售后中: '售后处理中，请留意平台通知',
  已取消: '订单已取消',
}
const showCode = computed(() => !goods.value && ['待评估', '待服务', '服务中'].includes(o.value.status))
const showLogistics = computed(() => goods.value && ['待收货', '已完成', '售后中'].includes(o.value.status))
const latestTrack = computed(() => logisticsOf(o.value).tracks[0])
</script>

<template>
  <AppScreen title="订单详情">
    <template v-if="actions.length" #footer>
      <button v-for="a in actions" :key="a.key" class="btn grow" :class="'btn-' + a.style" @click="run(o, a.key)">{{ a.label }}</button>
    </template>

    <div class="pad stack">
      <section class="status card card-pad" :class="{ warm: unpaid || o.status === '售后中', dim: ['已完成', '已取消'].includes(o.status) }">
        <b>{{ o.status }}</b>
        <span class="t-12">{{ hints[o.status] }}<template v-if="o.left"> · 剩余 <span class="num">{{ o.left }}</span></template></span>
      </section>

      <section v-if="goods" class="card card-pad addr">
        <span class="ico"><Icon name="pin" :size="16" /></span>
        <span class="grow">
          <b class="t-14">张女士 <span class="num">138****2888</span></b>
          <span class="t-12 muted block">上海市静安区南京西路 1288 号 8F</span>
        </span>
      </section>

      <button v-if="showLogistics" class="card card-pad track" @click="run(o, 'logistics')">
        <span class="ico blue"><Icon name="truck" :size="16" /></span>
        <span class="grow">
          <b class="t-14">{{ latestTrack.title }}</b>
          <span class="t-12 muted block num">{{ latestTrack.time }}</span>
        </span>
        <Icon name="right" :size="14" />
      </button>

      <section class="card card-pad item">
        <span class="thumb cover"><img :src="o.img" :alt="o.name" /></span>
        <span class="grow info">
          <b class="t-14">{{ o.name }}</b>
          <span class="t-12 muted">{{ o.desc }}</span>
        </span>
        <span class="price"><small>¥</small>{{ o.price }}</span>
      </section>

      <section v-if="showCode" class="card code">
        <p class="t-13 muted">到店核销码</p>
        <span class="qr-ph" aria-hidden="true"><Icon name="qr" :size="96" :stroke="1.4" /></span>
        <b class="num code-no">8826 4410 3317</b>
        <span class="t-12 muted">请向员工出示此码完成到店核销 · 有效期至 2027-02-28</span>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">订单金额</span><span class="cell-value num">¥{{ o.price }}</span></div>
        <div class="cell"><span class="cell-label">优惠券抵扣</span><span class="cell-value num">−¥0</span></div>
        <div class="cell"><span class="cell-label">积分抵扣</span><span class="cell-value num">−¥0</span></div>
        <div v-if="goods" class="cell"><span class="cell-label">运费</span><span class="cell-value num">¥0</span></div>
        <div class="cell"><span class="cell-label">{{ unpaid ? '应付金额' : '实付金额' }}</span><span class="cell-value price"><small>¥</small>{{ o.price }}</span></div>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">订单编号</span><span class="cell-value num">{{ o.no }}</span></div>
        <div class="cell"><span class="cell-label">下单时间</span><span class="cell-value num">{{ o.date }} 10:18</span></div>
        <div class="cell"><span class="cell-label">支付时间</span><span class="cell-value num">{{ unpaid ? '待支付' : o.status === '已取消' ? '—' : o.date + ' 10:19' }}</span></div>
        <div class="cell"><span class="cell-label">支付方式</span><span class="cell-value">{{ unpaid || o.status === '已取消' ? '—' : '微信支付' }}</span></div>
        <div v-if="goods" class="cell"><span class="cell-label">配送方式</span><span class="cell-value">快递配送</span></div>
      </section>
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
  </AppScreen>
</template>

<style scoped>
.status { display: flex; flex-direction: column; gap: 6px; color: #fff; background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue)); }
.status.warm { background: linear-gradient(130deg, var(--c-primary-deep), var(--c-primary)); }
.status.dim { background: linear-gradient(130deg, #5f6670, #8a8f96); }
.status b { font-size: 18px; }
.status .t-12 { opacity: 0.9; }
.addr, .track { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; }
.ico { display: grid; place-items: center; flex: none; width: 34px; height: 34px; color: var(--c-primary-deep); background: var(--c-primary-soft, #fff1e4); border-radius: 12px; }
.ico.blue { color: var(--c-blue); background: var(--c-blue-soft); }
.block { display: block; margin-top: 4px; }
.item { display: flex; align-items: center; gap: 12px; }
.cover { flex: none; width: 72px; height: 72px; border-radius: 14px; }
.info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.code { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 16px; text-align: center; }
.code p { margin: 0; }
.qr-ph { display: grid; place-items: center; width: 150px; height: 150px; color: var(--c-ink); background: #f5f7fa; border-radius: 14px; }
.code-no { font-size: 18px; letter-spacing: 0.1em; }
</style>
