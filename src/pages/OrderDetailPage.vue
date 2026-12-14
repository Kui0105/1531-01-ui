<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import OrderRecordDetail from '../components/OrderRecordDetail.vue'
import { services } from '../data.js'
import { orders } from '../orders.js'

const nav = inject('nav')
const route = useRoute()
const fresh = route.query.fresh === '1'
const s = computed(() => services.find((x) => x.id === Number(route.query.id)) || services[3])
const qty = Number(route.query.qty) || (fresh ? 1 : 3)
const remain = fresh ? qty : 1
const paid = route.query.paid || (s.value.price * qty - 5).toFixed(2)
const no = route.query.no || (fresh ? 'LF202612100036' : 'LF202611020018')
const usage = fresh
  ? []
  : [
      { t: '2026-11-03 15:20', d: '第 2 次核销 · 林教练' },
      { t: '2026-10-28 16:00', d: '第 1 次核销 · 林教练' },
    ]
const assess = route.query.kind === 'assess'
const steps = assess ? ['购买评估', '选择门店与康复师', '到店评估'] : ['购买服务', '选择门店与康复师', '到店核销']
const stepOn = fresh ? 1 : 2
const kind = assess ? 'assess' : 'service'
const book = () => nav.go('booking', { id: s.value.id, no, kind })
const startNow = () =>
  assess ? nav.go('userAssessment', { id: s.value.id, no, mode: 'now' }) : nav.go('booking', { id: s.value.id, no, kind, mode: 'now' })
const record = computed(() => orders.find((x) => x.no === route.query.no))
</script>

<template>
  <OrderRecordDetail v-if="record" :order="record" />
  <AppScreen v-else title="订单详情">
    <template #footer>
      <button class="btn btn-line" @click="nav.go('afterSale', { no })">售后</button>
      <button class="btn btn-ghost grow" @click="book">{{ assess ? '预约评估' : '预约服务' }}</button>
      <button class="btn btn-primary grow" @click="startNow">{{ assess ? '立即评估' : '立即服务' }}</button>
    </template>
    <div class="pad stack">
      <section class="status card card-pad">
        <span class="row"><Icon name="ticket" :size="20" /><b>{{ fresh ? (assess ? '待评估' : '待预约') : '待使用' }}</b></span>
        <span class="t-12">{{ fresh ? '请选择门店、康复师与时间完成预约' : `剩余 ${remain} / ${qty} 次 · 有效期至 2027-02-28` }}</span>
        <ol class="steps" aria-label="服务流程">
          <li v-for="(t, i) in steps" :key="t" :class="{ done: i < stepOn, cur: i === stepOn }">
            <span class="dot num">{{ i < stepOn ? '' : i + 1 }}<Icon v-if="i < stepOn" name="check" :size="11" :stroke="3" /></span>{{ t }}
          </li>
        </ol>
      </section>

      <button v-if="fresh" class="card card-pad book-cta" @click="book">
        <span class="ico"><Icon name="calendar" :size="18" /></span>
        <span class="grow">
          <b class="t-14">{{ assess ? '选择门店与康复师开始评估' : '选择门店与康复师预约' }}</b>
          <span class="t-12 muted block">剩余 {{ remain }} 次可预约 · 支持到店前 24 小时改约</span>
        </span>
        <Icon name="right" :size="14" />
      </button>

      <section v-else class="card code">
        <p class="t-13 muted">到店核销码</p>
        <img src="/assets/qr-code.png" alt="到店核销二维码" class="qr" @error="(e) => (e.target.style.display = 'none')" />
        <span class="qr-ph" aria-hidden="true"><Icon name="qr" :size="96" :stroke="1.4" /></span>
        <b class="num code-no">8826 4410 3317</b>
        <span class="t-12 muted">员工扫码完成核销</span>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">服务项目</span><span class="cell-value">{{ s.name }}</span></div>
        <div class="cell"><span class="cell-label">规格</span><span class="cell-value">{{ s.time }} · 数量 ×{{ qty }} · 单价 ¥{{ s.price }}</span></div>
        <div class="cell"><span class="cell-label">会员折扣</span><span class="cell-value num">−¥5</span></div>
        <div class="cell"><span class="cell-label">实付金额</span><span class="cell-value price"><small>¥</small>{{ paid }}</span></div>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">订单编号</span><span class="cell-value num">{{ no }}</span></div>
        <div class="cell"><span class="cell-label">下单时间</span><span class="cell-value num">{{ fresh ? '2026-12-10 10:26' : '2026-11-02 10:18' }}</span></div>
        <div class="cell"><span class="cell-label">支付方式</span><span class="cell-value">微信支付</span></div>
      </section>

      <section v-if="usage.length" class="card card-pad sec">
        <h2 class="sec-title">使用记录</h2>
        <div v-for="u in usage" :key="u.t" class="between t-13">
          <span>{{ u.d }}</span><span class="muted num">{{ u.t }}</span>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.status { display: flex; flex-direction: column; gap: 6px; color: #fff; background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue)); }
.status b { font-size: 18px; }
.status .t-12 { opacity: 0.85; }
.steps { display: flex; justify-content: space-between; gap: 6px; margin: 10px 0 0; padding: 12px 0 0; list-style: none; font-size: 12px; border-top: 1px solid rgba(255, 255, 255, 0.18); }
.steps li { display: flex; align-items: center; gap: 6px; opacity: 0.6; }
.steps li.done, .steps li.cur { opacity: 1; }
.steps li.cur { font-weight: 700; }
.dot { display: grid; place-items: center; width: 18px; height: 18px; font-size: 11px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px currentColor; }
.done .dot { color: var(--c-blue-deep); background: #fff; box-shadow: none; }
.cur .dot { color: #fff; background: var(--c-primary); box-shadow: none; }
.book-cta { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.ico { display: grid; place-items: center; width: 36px; height: 36px; color: #fff; background: var(--c-primary); border-radius: 12px; }
.block { display: block; margin-top: 4px; }
.code { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 16px; }
.code p { margin: 0; }
.qr { width: 150px; height: 150px; }
.qr-ph { display: grid; place-items: center; width: 150px; height: 150px; color: var(--c-ink); background: #f5f7fa; border-radius: 14px; }
.qr:not([style*='none']) + .qr-ph { display: none; }
.code-no { font-size: 18px; letter-spacing: 0.1em; }
</style>
