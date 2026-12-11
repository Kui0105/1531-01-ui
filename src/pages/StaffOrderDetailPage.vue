<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import AppointmentFlowOverlays from '../components/AppointmentFlowOverlays.vue'
import BottomSheet from '../components/BottomSheet.vue'
import { currentManager } from '../employee.js'
import { managerBookings } from '../managerBookings.js'
import { resolveStaffOrder, unitPrice } from '../staffOrders.js'
import { actionLabel, recordLabel, useAppointmentFlow } from '../useAppointmentFlow.js'

const nav = inject('nav')
const route = useRoute()
const flow = useAppointmentFlow(nav, { src: () => o.value?.src })

const o = computed(() => resolveStaffOrder(route.query))
const price = computed(() => (o.value ? unitPrice(o.value.svc) : 0))
const amount = computed(() => price.value * (o.value?.total || 1))
const remain = computed(() => Math.max(0, (o.value?.total || 0) - (o.value?.used || 0)))
const evalRecord = computed(() => o.value?.records[0] || null)

const statusMeta = {
  待服务: { tone: 'warm', desc: '客户已预约，请按时到岗提供服务' },
  服务中: { tone: '', desc: '服务进行中，完成后请填写记录并核销订单' },
  待核销: { tone: 'gold', desc: '服务已完成，请扫码核销订单' },
  使用中: { tone: '', desc: '订单使用中，可查看剩余次数与核销记录' },
  已完成: { tone: 'dim', desc: '订单已完成，感谢您的专业服务' },
}
const meta = computed(() => statusMeta[o.value?.status] || statusMeta.服务中)

const me = computed(() => currentManager())
const isManagerView = computed(() => o.value?.src === 'm')
const mine = computed(() => isManagerView.value && me.value.kind === '技术型店长' && o.value.raw.coach === me.value.name)

const actions = computed(() => {
  const x = o.value
  if (!x) return []
  const a = x.raw
  const list = []
  const add = (key, label, style = 'line') => list.push({ key, label, style })
  if (x.kind === 'order') {
    add('archive', '查看档案')
    add('history', '服务记录', 'primary')
    return list
  }
  if (a.status === '已完成') return isManagerView.value ? [{ key: 'archive', label: '查看档案', style: 'line' }] : []
  if (isManagerView.value && !mine.value) {
    add('archive', '查看档案')
    if (a.status === '待服务') add('coach', '更换康复师')
    if (!a.redeemed) add('scan', '扫码核销', 'primary')
    return list
  }
  if (a.status === '待服务') {
    add('archive', '查看档案')
    if (isManagerView.value) add('coach', '更换康复师')
    add('start', actionLabel(a), isManagerView.value ? 'primary' : 'ghost')
    if (!isManagerView.value && !a.redeemed) add('scan', '核销订单', 'primary')
    return list
  }
  if (a.status === '服务中' && a.isNutrition) {
    add('copy', '复制链接')
    add('upload', '上传评估报告', 'ghost')
  } else if (a.status === '服务中') {
    if (a.needSummary && !a.summaryDone) add('summary', '填写康复小结', 'ghost')
    else if (!a.needSummary) add('record', recordLabel(a), 'ghost')
  }
  if (!a.redeemed) add('scan', '核销订单', 'primary')
  return list
})

function run(key) {
  const x = o.value
  const a = x.raw
  if (key === 'archive') return nav.go('rehabRecord', { id: x.customerId })
  if (key === 'history') return nav.go('therapistServiceHistory', { order: x.id })
  if (key === 'start') return flow.askStart(a)
  if (key === 'record') return flow.fillRecord(a)
  if (key === 'summary') return flow.fillSummary(a)
  if (key === 'scan') return flow.openScan(a)
  if (key === 'copy') return flow.copyLink(a)
  if (key === 'upload') return flow.openUpload(a)
  if (key === 'coach') {
    chosen.value = a.coach
    sheetOpen.value = true
  }
}

const coaches = [
  { name: '林教练', rank: '高级康复师Ⅲ', avatar: '/assets/coach-lin.png' },
  { name: '赵教练', rank: '高级康复师Ⅱ', avatar: '/assets/coach-zhao.png' },
  { name: '陈教练', rank: '康复师Ⅱ', avatar: '/assets/coach-chen.png' },
  { name: '周店长', rank: '技术型店长', avatar: '/assets/coach-chen.png' },
]
const sheetOpen = ref(false)
const chosen = ref('')
const coachOptions = computed(() => {
  const b = o.value?.raw
  if (!b) return []
  return coaches.map((c) => {
    const current = c.name === b.coach
    const busy = !current && managerBookings.some((x) => x !== b && x.d === b.d && x.time === b.time && x.coach === c.name && x.status !== '已完成')
    return { ...c, current, busy, note: current ? '当前康复师' : busy ? '该时段已有预约' : '该时段空闲' }
  })
})
function confirmCoach() {
  const b = o.value.raw
  if (!chosen.value || chosen.value === b.coach) return
  b.coach = chosen.value
  sheetOpen.value = false
  nav.toast(`已更换为${chosen.value}，已通知客户`)
}
</script>

<template>
  <AppScreen title="订单详情">
    <div v-if="o" class="pad stack">
      <section class="card card-pad status" :class="meta.tone">
        <span class="between"><b>{{ o.status }}</b><span class="pill t-12">{{ o.isEval ? '评估' : '服务' }} · {{ o.redeemed ? '已核销' : '未核销' }}</span></span>
        <span class="t-12">{{ meta.desc }}</span>
      </section>

      <section class="card card-pad goods">
        <img class="cover" :src="o.img" :alt="o.svc" />
        <span class="grow g-info">
          <b class="t-14 ellipsis">{{ o.svc }}</b>
          <span class="t-12 muted">{{ o.isEval ? '评估服务' : '康复服务' }}<template v-if="o.dur"> · {{ o.dur }}</template> · 数量 ×{{ o.total }}</span>
        </span>
        <b class="num t-orange price">¥{{ price }}</b>
      </section>

      <section v-if="o.kind === 'appt'" class="card cells">
        <h3 class="sec-t cell-head">预约信息</h3>
        <div class="cell"><span class="muted">预约时间</span><span class="num">{{ o.when }} · {{ o.dur }}</span></div>
        <div class="cell"><span class="muted">预约门店</span><span>{{ o.store }}</span></div>
        <div class="cell"><span class="muted">服务人员</span><span>{{ o.coach }}</span></div>
      </section>

      <template v-if="!o.isEval">
        <section class="card card-pad">
          <h3 class="sec-t">服务次数</h3>
          <div class="counts">
            <div><b class="num">{{ o.total }}</b><small>总次数</small></div>
            <div><b class="num">{{ o.used }}</b><small>已核销</small></div>
            <div class="hl"><b class="num">{{ remain }}</b><small>剩余次数</small></div>
          </div>
          <p class="t-12 muted num">有效期至 {{ o.expiry }}</p>
        </section>
        <section class="card card-pad">
          <h3 class="sec-t">核销记录</h3>
          <div v-for="(r, i) in o.records" :key="r.time + i" class="rec">
            <span class="between"><b class="t-13">第 {{ o.records.length - i }} 次核销</b><span class="tag tag-blue">已核销</span></span>
            <span class="t-13">{{ r.service }}</span>
            <span class="t-12 muted">{{ r.store }} · {{ r.coach }}</span>
            <span class="t-12 muted num">{{ r.time }}</span>
          </div>
          <p v-if="!o.records.length" class="t-13 muted empty">暂无核销记录</p>
        </section>
      </template>

      <section v-else class="card cells">
        <h3 class="sec-t cell-head">{{ o.redeemed ? '核销记录' : '核销信息' }}</h3>
        <div class="cell"><span class="muted">核销状态</span><span :class="o.redeemed ? '' : 't-orange'">{{ o.redeemed ? '已核销' : '待核销' }}</span></div>
        <div class="cell"><span class="muted">核销时间</span><span class="num">{{ evalRecord?.time || '—' }}</span></div>
        <template v-if="o.redeemed">
          <div class="cell"><span class="muted">评估门店</span><span>{{ evalRecord?.store || o.store }}</span></div>
          <div class="cell"><span class="muted">评估康复师</span><span>{{ evalRecord?.coach || o.coach }}</span></div>
        </template>
      </section>

      <section class="card cells">
        <h3 class="sec-t cell-head">优惠信息</h3>
        <div class="cell"><span class="muted">订单金额</span><span class="num">¥{{ amount }}</span></div>
        <div class="cell"><span class="muted">优惠券抵扣</span><span class="num">−¥0</span></div>
        <div class="cell"><span class="muted">积分抵扣</span><span class="num">−¥0</span></div>
        <div class="cell"><span class="muted">实付金额</span><b class="num t-orange">¥{{ amount }}</b></div>
      </section>

      <section class="card cells">
        <h3 class="sec-t cell-head">订单信息</h3>
        <div class="cell"><span class="muted">订单编号</span><span class="num">{{ o.id }}</span></div>
        <div class="cell"><span class="muted">下单时间</span><span class="num">{{ o.created }}</span></div>
        <div class="cell"><span class="muted">客户姓名</span><span>{{ o.customer }}</span></div>
        <div class="cell"><span class="muted">联系电话</span><span class="num">{{ o.phone }}</span></div>
        <div class="cell"><span class="muted">有效期</span><span class="num">{{ o.expiry }}</span></div>
      </section>
    </div>
    <p v-else class="pad t-13 muted empty">未找到该订单</p>

    <template v-if="actions.length" #footer>
      <div class="foot-acts">
        <button v-for="a in actions" :key="a.key" class="btn foot-btn" :class="'btn-' + a.style" @click="run(a.key)">{{ a.label }}</button>
      </div>
    </template>

    <template #overlay>
      <AppointmentFlowOverlays :flow="flow" :toast="nav.toast" />
      <BottomSheet :open="sheetOpen" title="更换康复师" @close="sheetOpen = false">
        <div class="coach-list" role="radiogroup" aria-label="选择康复师">
          <button
            v-for="c in coachOptions"
            :key="c.name"
            class="opt"
            role="radio"
            :aria-checked="chosen === c.name"
            :disabled="c.busy"
            :class="{ on: chosen === c.name }"
            @click="chosen = c.name"
          >
            <img class="av" :src="c.avatar" alt="" />
            <span class="grow opt-meta"><b class="t-14">{{ c.name }}</b><span class="t-12 muted">{{ c.rank }} · {{ c.note }}</span></span>
          </button>
        </div>
        <div class="sheet-foot">
          <button class="btn btn-line" @click="sheetOpen = false">取消</button>
          <button class="btn btn-primary" :disabled="!chosen || chosen === o?.raw?.coach" @click="confirmCoach">确认更换</button>
        </div>
      </BottomSheet>
    </template>
  </AppScreen>
</template>

<style scoped>
.status { display: flex; flex-direction: column; gap: 6px; color: #fff; background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue)); }
.status.warm { background: linear-gradient(130deg, var(--c-primary-deep), var(--c-primary)); }
.status.gold { background: linear-gradient(130deg, #b77a06, #e0a526); }
.status.dim { background: linear-gradient(130deg, #5f6670, #8a8f96); }
.status b { font-size: 18px; }
.status .t-12 { opacity: 0.92; }
.pill { padding: 2px 10px; background: rgba(255, 255, 255, 0.2); border-radius: 10px; }
.goods { display: flex; align-items: center; gap: 12px; }
.cover { flex: none; width: 64px; height: 64px; object-fit: cover; border-radius: 12px; }
.g-info { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.price { font-size: 16px; }
.cells { padding: 0 0 4px; overflow: hidden; }
.sec-t { margin: 0 0 12px; font-size: 15px; font-weight: 700; }
.cell-head { margin: 0; padding: 14px 16px 4px; }
.cell { display: flex; justify-content: space-between; gap: 12px; padding: 12px 16px; font-size: 13px; box-shadow: inset 0 -1px 0 var(--c-line); }
.cell:last-child { box-shadow: none; }
.counts { display: flex; gap: 8px; margin-bottom: 10px; }
.counts div { display: flex; flex: 1; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0; background: #f5f7fa; border-radius: 12px; }
.counts b { font-size: 18px; }
.counts small { font-size: 12px; color: var(--c-muted, #8a8f96); }
.counts .hl { color: var(--c-primary-deep); background: var(--c-primary-soft, #fff1e4); }
.rec { display: flex; flex-direction: column; gap: 4px; padding: 12px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.rec:first-of-type { padding-top: 0; }
.rec:last-of-type { box-shadow: none; padding-bottom: 0; }
.empty { padding: 16px 0; text-align: center; }
.foot-acts { flex: 1; min-width: 0; display: flex; justify-content: flex-end; align-items: center; gap: 8px; }
.foot-btn { flex: 0 0 auto; height: 34px; padding: 0 14px; font-size: 13px; border-radius: 17px; white-space: nowrap; }
.coach-list { display: flex; flex-direction: column; gap: 8px; }
.opt { display: flex; align-items: center; gap: 12px; padding: 10px 12px; text-align: left; background: #f5f7fa; border: 1px solid transparent; border-radius: 12px; }
.opt.on { background: var(--c-primary-soft, #fff1e4); border-color: var(--c-primary); }
.opt:disabled { opacity: 0.5; }
.av { width: 40px; height: 40px; object-fit: cover; border-radius: 50%; }
.opt-meta { display: flex; flex-direction: column; gap: 2px; }
.sheet-foot { display: flex; gap: 10px; margin-top: 16px; }
.sheet-foot .btn { flex: 1; }
</style>
