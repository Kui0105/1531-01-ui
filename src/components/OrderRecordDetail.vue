<script setup>
import { computed, inject } from 'vue'
import AppScreen from './AppScreen.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import Icon from './Icon.vue'
import { orderActions, useOrderActions } from '../orderActions.js'
import { logisticsOf, totalUses, remainingUses } from '../orders.js'

const props = defineProps({ order: { type: Object, required: true } })
const nav = inject('nav')
const { pendingCancel, pendingReceive, run, confirmCancel, confirmReceive, cancelMessage } = useOrderActions(nav)

const active = computed(() => ['待评估', '待服务', '服务中', '已完成'].includes(o.value.status))
const isService = computed(() => o.value.type === '服务订单')
const isAssess = computed(() => o.value.type === '评估订单')
const records = computed(() => [...(o.value.redemptions || [])].reverse())
const expiry = computed(() => o.value.expiry || '2027-02-28')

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
      <div class="foot-acts">
        <button v-for="a in actions" :key="a.key" class="btn foot-btn" :class="'btn-' + a.style" @click="run(o, a.key)">{{ a.label }}</button>
      </div>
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
        <span class="t-12 muted">请向员工出示此码完成到店核销 · 有效期至 <span class="num">{{ expiry }}</span></span>
      </section>

      <template v-if="isService && active">
        <section class="card card-pad">
          <h3 class="sec-t">服务次数</h3>
          <div class="counts">
            <div><small>总次数</small><b class="num">{{ totalUses(o) }}</b></div>
            <div><small>已核销</small><b class="num">{{ (o.redemptions || []).length }}</b></div>
            <div class="hl"><small>剩余次数</small><b class="num">{{ remainingUses(o) }}</b></div>
          </div>
          <p class="t-12 muted">购买 {{ totalUses(o) }} 份 · 每份 1 次 · 有效期至 <span class="num">{{ expiry }}</span></p>
        </section>
        <section class="card card-pad">
          <h3 class="sec-t">核销记录</h3>
          <ol v-if="records.length" class="records">
            <li v-for="(r, i) in records" :key="r.time">
              <div class="between">
                <b class="t-14">第 {{ records.length - i }} 次核销</b>
                <span class="tag-ok t-12">已核销</span>
              </div>
              <span class="t-12 muted">{{ o.name }}</span>
              <span class="t-12 muted">{{ r.store }} · {{ r.coach }}</span>
              <time class="t-12 muted num">{{ r.time }}</time>
            </li>
          </ol>
          <p v-else class="t-13 muted empty-rec">暂无核销记录</p>
        </section>
      </template>

      <section v-if="isAssess && active" class="card cells">
        <h3 class="sec-t cell-head">{{ o.redeemed ? '核销记录' : '核销信息' }}</h3>
        <div class="cell"><span class="cell-label">核销状态</span><span class="cell-value" :class="{ ok: o.redeemed }">{{ o.redeemed ? '已核销' : '待核销' }}</span></div>
        <div class="cell"><span class="cell-label">核销时间</span><span class="cell-value num">{{ o.redeemed?.time || '—' }}</span></div>
        <template v-if="o.redeemed">
          <div class="cell"><span class="cell-label">评估门店</span><span class="cell-value">{{ o.redeemed.store }}</span></div>
          <div class="cell"><span class="cell-label">评估康复师</span><span class="cell-value">{{ o.redeemed.coach }}</span></div>
        </template>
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
        <div v-if="!goods && active" class="cell"><span class="cell-label">有效期</span><span class="cell-value num">{{ expiry }}</span></div>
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
.foot-acts { flex: 1; min-width: 0; display: flex; justify-content: flex-end; align-items: center; gap: 8px; }
.foot-btn { flex: 0 0 auto; height: 34px; padding: 0 14px; font-size: 13px; letter-spacing: 0.02em; border-radius: 17px; white-space: nowrap; }
.foot-btn.btn-primary { box-shadow: 0 6px 14px -8px rgba(234, 111, 11, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
.foot-btn.btn-blue { box-shadow: 0 6px 14px -8px rgba(15, 63, 122, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.25); }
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
.sec-t { margin: 0 0 12px; font-size: 15px; font-weight: 700; }
.cell-head { margin: 0; padding: 14px 16px 4px; }
.counts { display: flex; gap: 8px; margin-bottom: 10px; }
.counts div { display: flex; flex: 1; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0; background: #f5f7fa; border-radius: 12px; }
.counts small { font-size: 12px; color: var(--c-muted, #8a8f96); }
.counts b { font-size: 20px; }
.counts .hl { color: var(--c-primary-deep); background: var(--c-primary-soft, #fff1e4); }
.records { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.records li { display: flex; flex-direction: column; gap: 4px; padding: 12px 0; border-top: 1px solid #eef0f3; }
.records li:first-child { padding-top: 0; border-top: 0; }
.tag-ok { padding: 2px 8px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 999px; }
.ok { color: var(--c-blue); font-weight: 600; }
.empty-rec { margin: 0; padding: 8px 0; text-align: center; }
</style>
