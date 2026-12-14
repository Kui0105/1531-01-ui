<script setup>
import { computed, inject, ref, watch } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { currentManager } from '../employee.js'
import { customers } from '../therapist.js'
import { TODAY, bookingSlots, durationOf, managerBookings } from '../managerBookings.js'

const nav = inject('nav')
const me = computed(() => currentManager())

const customerId = ref('')
const orderId = ref('')
const coach = ref('')
const day = ref(0)
const time = ref('')
const confirmOpen = ref(false)

const customer = computed(() => customers.find((c) => c.id === customerId.value))
const orders = computed(() => (customer.value?.orders || []).filter((o) => o.used < o.total))
const order = computed(() => orders.value.find((o) => o.id === orderId.value))
const coaches = computed(() => {
  const list = ['林教练', '赵教练', '陈教练']
  return me.value.kind === '技术型店长' ? [...list, me.value.name] : list
})

const weekLabels = '日一二三四五六'
const restDays = [13, 19, 20]
const days = Array.from({ length: 11 }, (_, i) => {
  const d = TODAY + i
  return { d, w: weekLabels[new Date(`2026-12-${String(d).padStart(2, '0')}T12:00:00`).getDay()], rest: restDays.includes(d) }
})
const drag = { el: null, id: 0, x: 0, left: 0, moved: false }
function onDatesDown(e) {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  Object.assign(drag, { el: e.currentTarget, id: e.pointerId, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false })
}
function onDatesMove(e) {
  if (!drag.el || e.pointerId !== drag.id) return
  const dx = e.clientX - drag.x
  if (!drag.moved && Math.abs(dx) > 4) {
    drag.moved = true
    drag.el.setPointerCapture(e.pointerId)
    drag.el.classList.add('dragging')
  }
  if (drag.moved) drag.el.scrollLeft = drag.left - dx
}
function onDatesUp() {
  if (!drag.el) return
  drag.el.classList.remove('dragging')
  drag.el = null
}
function onDatesClickCapture(e) {
  if (drag.moved) { e.stopPropagation(); e.preventDefault(); drag.moved = false }
}
function onDatesWheel(e) {
  const el = e.currentTarget
  if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || el.scrollWidth <= el.clientWidth) return
  const max = el.scrollWidth - el.clientWidth
  if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max)) return
  e.preventDefault()
  el.scrollLeft += e.deltaY
}

const slots = computed(() => (coach.value && day.value ? bookingSlots(day.value, coach.value) : []))
const freeCount = computed(() => slots.value.filter((s) => s.available).length)

const MAX_SHOWN = 20
const inputEl = ref(null)
const pickerOpen = ref(false)
const query = ref('')
const active = ref(0)
const inputText = computed(() => (pickerOpen.value ? query.value : customer.value ? `${customer.value.name}  ${customer.value.phone}` : ''))
const matched = computed(() => {
  const kw = query.value.trim().toLowerCase()
  if (!kw) return customers
  return customers.filter((c) => [c.name, c.phone, c.phone.replace(/\*/g, ''), c.type].some((v) => v.toLowerCase().includes(kw)))
})
const shown = computed(() => matched.value.slice(0, MAX_SHOWN))

function openPicker() {
  query.value = ''
  active.value = Math.max(0, shown.value.findIndex((c) => c.id === customerId.value))
  pickerOpen.value = true
}
function onInput(e) {
  query.value = e.target.value
  active.value = 0
  pickerOpen.value = true
}
function pickCustomer(c) {
  customerId.value = c.id
  pickerOpen.value = false
  inputEl.value?.blur()
}
function clearCustomer() {
  customerId.value = ''
  inputEl.value?.focus()
}
function onKey(e) {
  if (e.isComposing || e.keyCode === 229) return
  if (e.key === 'ArrowDown') { e.preventDefault(); active.value = Math.min(active.value + 1, shown.value.length - 1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); active.value = Math.max(active.value - 1, 0) }
  else if (e.key === 'Enter' && shown.value[active.value]) { e.preventDefault(); pickCustomer(shown.value[active.value]) }
  else if (e.key === 'Escape') { pickerOpen.value = false; inputEl.value?.blur() }
}

watch(customerId, () => { orderId.value = '' })
watch(orderId, () => { coach.value = '' })
watch(coach, () => { day.value = 0 })
watch(day, () => { time.value = '' })

const dateText = computed(() => (day.value ? `2026-12-${String(day.value).padStart(2, '0')}` : ''))
const canSubmit = computed(() => !!(customer.value && order.value && coach.value && day.value && slots.value.some((s) => s.time === time.value && s.available)))

function submit() {
  if (!customer.value || !order.value) return nav.toast('请选择客户及其可预约服务')
  if (!canSubmit.value) return nav.toast('请选择康复师、日期和可预约时段')
  confirmOpen.value = true
}

function confirmBooking() {
  confirmOpen.value = false
  const slot = bookingSlots(day.value, coach.value).find((s) => s.time === time.value)
  if (!slot?.available) {
    time.value = ''
    return nav.toast('该时段已不可预约，请重新选择')
  }
  const o = order.value
  const id = `SO${Date.now()}`
  managerBookings.push({
    d: day.value, id, name: customer.value.name, svc: o.name, dur: durationOf(o.name),
    used: o.used, total: o.total, time: time.value, coach: coach.value, status: '待服务', img: o.img,
  })
  if (o.name.includes('评估') && !o.name.includes('营养')) {
    nav.replace('assessmentForm', { order: id })
    return nav.toast('代客预约已提交，请填写评估资料')
  }
  const d = day.value
  nav.replace('managerSchedule', { tab: '预约服务', d })
  nav.toast('代客预约已提交')
}
</script>

<template>
  <AppScreen title="代客预约" role="manager">
    <div class="pad stack">
      <section class="card card-pad intro">
        <b class="t-15">代客预约</b>
        <p class="t-12 muted">选择客户、可用服务和预约人员后，确认可预约时段并提交。</p>
      </section>

      <section class="card card-pad step" aria-labelledby="s1">
        <h2 id="s1" class="t-14"><span class="no num">1</span>选择客户</h2>
        <div class="combo" :class="{ open: pickerOpen }">
          <div class="cb-field">
            <svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input
              ref="inputEl" :value="inputText" type="text" class="t-14" placeholder="输入姓名 / 手机号 / 客户类型搜索"
              role="combobox" aria-autocomplete="list" aria-controls="customer-list" :aria-expanded="pickerOpen"
              aria-labelledby="s1" autocomplete="off"
              @focus="openPicker" @input="onInput" @blur="pickerOpen = false" @keydown="onKey"
            >
            <button v-if="customer && !pickerOpen" class="clear" aria-label="清除已选客户" @click="clearCustomer">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <svg v-else class="caret" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </div>
          <div v-if="pickerOpen" id="customer-list" class="menu" role="listbox" aria-label="客户列表">
            <p class="menu-meta t-11 muted">{{ query.trim() ? `匹配到 ${matched.length} 位客户` : `共 ${customers.length} 位客户，可输入关键词筛选` }}</p>
            <button
              v-for="(c, i) in shown" :key="c.id" class="row" role="option"
              :class="{ on: customerId === c.id, hl: i === active }" :aria-selected="customerId === c.id"
              @mousedown.prevent @click="pickCustomer(c)" @mouseenter="active = i"
            >
              <span class="avatar" aria-hidden="true">{{ c.name.slice(0, 1) }}</span>
              <span class="grow">
                <b class="t-14">{{ c.name }}</b>
                <span class="t-12 muted num block">{{ c.phone }}</span>
              </span>
              <span class="tag t-11">{{ c.type }}</span>
            </button>
            <p v-if="!matched.length" class="empty t-12 muted">未找到匹配的客户</p>
            <p v-else-if="matched.length > shown.length" class="empty t-11 muted">仅显示前 {{ shown.length }} 位，请输入更精确的关键词</p>
          </div>
        </div>
        <div v-if="customer && !pickerOpen" class="picked">
          <span class="avatar" aria-hidden="true">{{ customer.name.slice(0, 1) }}</span>
          <span class="grow">
            <b class="t-14">{{ customer.name }}</b>
            <span class="t-12 muted num block">{{ customer.phone }} · 可预约服务 {{ orders.length }} 项</span>
          </span>
          <span class="tag t-11">{{ customer.type }}</span>
        </div>
      </section>

      <section class="card card-pad step" :class="{ off: !customer }" aria-labelledby="s2">
        <h2 id="s2" class="t-14"><span class="no num">2</span>选择可预约服务</h2>
        <p v-if="!customer" class="hint t-12 muted">请先选择客户</p>
        <p v-else-if="!orders.length" class="hint t-12 muted">该客户暂无可预约服务</p>
        <div v-else class="opts">
          <button
            v-for="o in orders" :key="o.id" class="row" :class="{ on: orderId === o.id }"
            :aria-pressed="orderId === o.id" @click="orderId = o.id"
          >
            <img :src="o.img" alt="" class="cover" />
            <span class="grow">
              <b class="t-14">{{ o.name }}</b>
              <span class="t-12 muted num block">剩余 {{ o.total - o.used }} 次 · 有效期至 {{ o.expiry }}</span>
            </span>
          </button>
        </div>
      </section>

      <section class="card card-pad step" :class="{ off: !order }" aria-labelledby="s3">
        <h2 id="s3" class="t-14"><span class="no num">3</span>选择康复师</h2>
        <p v-if="!order" class="hint t-12 muted">请先选择服务</p>
        <div v-else class="chips">
          <button
            v-for="c in coaches" :key="c" class="chip" :class="{ on: coach === c }"
            :aria-pressed="coach === c" @click="coach = c"
          >{{ c }}<small v-if="c === me.name"> · 店长</small></button>
        </div>
      </section>

      <section class="card card-pad step" :class="{ off: !coach }" aria-labelledby="s4">
        <h2 id="s4" class="t-14"><span class="no num">4</span>选择预约日期</h2>
        <p v-if="!coach" class="hint t-12 muted">请先选择康复师</p>
        <div
          v-else class="dates" role="group" aria-label="可预约日期，可左右滑动"
          @pointerdown="onDatesDown" @pointermove="onDatesMove" @pointerup="onDatesUp" @pointercancel="onDatesUp"
          @click.capture="onDatesClickCapture" @wheel="onDatesWheel"
        >
          <button
            v-for="x in days" :key="x.d" class="date" :class="{ on: day === x.d }" :disabled="x.rest"
            :aria-pressed="day === x.d" :aria-label="`12 月 ${x.d} 日 周${x.w}${x.rest ? ' 休息' : ''}`" @click="day = x.d"
          >
            <small>{{ x.d === TODAY ? '今天' : `周${x.w}` }}</small>
            <b class="num">{{ x.d }}</b>
            <small>{{ x.rest ? '休息' : '12 月' }}</small>
          </button>
        </div>
      </section>

      <section class="card card-pad step" :class="{ off: !day }" aria-labelledby="s5">
        <div class="between">
          <h2 id="s5" class="t-14"><span class="no num">5</span>选择预约时段</h2>
          <span v-if="day" class="t-12 muted num">可约 {{ freeCount }} 个</span>
        </div>
        <p v-if="!day" class="hint t-12 muted">请先选择预约日期</p>
        <div v-else class="slots">
          <button
            v-for="s in slots" :key="s.time" class="slot num" :class="{ on: time === s.time }" :disabled="!s.available"
            :aria-pressed="time === s.time" :aria-label="`${s.time}${s.available ? '' : ' 不可预约'}`" @click="time = s.time"
          >
            {{ s.time }}<small v-if="!s.available">{{ s.reason }}</small>
          </button>
        </div>
      </section>

      <section v-if="canSubmit" class="card card-pad summary" aria-live="polite">
        <b class="t-14">预约确认</b>
        <p class="t-13">{{ customer.name }} · {{ order.name }}</p>
        <p class="t-13 num">{{ coach }} · {{ dateText }} {{ time }}</p>
      </section>
    </div>

    <template #overlay>
      <div class="cta">
        <button class="submit" :disabled="!canSubmit" @click="submit">确认下单</button>
      </div>
      <ConfirmDialog
        :open="confirmOpen"
        title="确认代客下单"
        :message="canSubmit ? `${customer.name} · ${order.name}\n${coach}\n${dateText} ${time}` : ''"
        confirm-text="确认下单"
        @cancel="confirmOpen = false"
        @confirm="confirmBooking"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.pad { padding-bottom: 104px; }
.intro p { margin-top: 4px; line-height: 1.5; }
.step h2 { display: flex; align-items: center; gap: 8px; font-weight: 700; }
.step.off h2 { color: var(--c-sub); }
.no { display: inline-grid; place-items: center; width: 20px; height: 20px; font-size: 11px; font-weight: 700; color: #fff; background: var(--c-primary); border-radius: 50%; }
.step.off .no { background: #c9d1dc; }
.hint { margin-top: 10px; }
.opts { display: flex; flex-direction: column; gap: 8px; margin-top: 12px; }
.row { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 12px; text-align: left; background: #f6f8fb; border: 1.5px solid transparent; border-radius: 12px; transition: border-color 0.2s, background 0.2s; }
.row.on { background: #fff6ee; border-color: var(--c-primary); }
.row .grow { flex: 1; min-width: 0; }
.row .block { margin-top: 2px; }
.combo { margin-top: 12px; }
.cb-field { display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 12px; color: var(--c-sub); background: #f6f8fb; border: 1.5px solid transparent; border-radius: 12px; transition: border-color 0.2s, background 0.2s; }
.combo.open .cb-field { background: #fff; border-color: var(--c-primary); }
.cb-field input { flex: 1; min-width: 0; height: 100%; color: var(--c-ink); background: transparent; border: 0; outline: none; }
.cb-field input::placeholder { font-size: 13px; color: #a3adbb; }
.ico, .caret { flex: none; }
.combo.open .caret { transform: rotate(180deg); }
.clear { display: grid; place-items: center; flex: none; width: 22px; height: 22px; color: #fff; background: #c9d1dc; border-radius: 50%; }
.menu { display: flex; flex-direction: column; gap: 6px; max-height: 280px; margin-top: 8px; padding: 8px; overflow-y: auto; background: #fff; border: 1px solid #edf0f4; border-radius: 12px; box-shadow: 0 10px 24px rgba(30, 42, 66, 0.1); overscroll-behavior: contain; }
.menu-meta { padding: 2px 4px 4px; }
.menu .row { background: transparent; }
.menu .row.hl { background: #f6f8fb; }
.menu .row.on { background: #fff6ee; border-color: var(--c-primary); }
.empty { padding: 12px 4px; text-align: center; }
.picked { display: flex; align-items: center; gap: 12px; margin-top: 10px; padding: 10px 12px; background: #fff6ee; border: 1.5px solid var(--c-primary); border-radius: 12px; }
.picked .grow { flex: 1; min-width: 0; }
.picked .block { margin-top: 2px; }
.avatar { display: grid; place-items: center; flex: none; width: 36px; height: 36px; font-size: 14px; font-weight: 700; color: var(--c-primary); background: #ffeedd; border-radius: 50%; }
.cover { flex: none; width: 44px; height: 44px; object-fit: cover; border-radius: 10px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.chip { padding: 8px 16px; font-size: 13px; font-weight: 600; color: var(--c-ink); background: #f6f8fb; border: 1.5px solid transparent; border-radius: 999px; }
.chip.on { color: var(--c-primary); background: #fff6ee; border-color: var(--c-primary); }
.chip small { font-weight: 400; color: var(--c-sub); }
.dates { display: flex; gap: 8px; margin: 12px -16px 0; padding: 0 16px 2px; overflow-x: auto; scrollbar-width: none; touch-action: pan-x pan-y; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; cursor: grab; user-select: none; }
.dates.dragging { cursor: grabbing; }
.dates.dragging .date { pointer-events: none; }
.dates::-webkit-scrollbar { display: none; }
.date { display: flex; flex: none; flex-direction: column; align-items: center; gap: 2px; width: 52px; padding: 8px 0; background: #f6f8fb; border-radius: 12px; }
.date small { font-size: 11px; color: var(--c-sub); }
.date b { font-size: 17px; color: var(--c-ink); }
.date.on { background: linear-gradient(160deg, #ff9b3d, var(--c-primary)); }
.date.on small, .date.on b { color: #fff; }
.date:disabled { opacity: 0.45; }
.slots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
.slot { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; height: 44px; font-size: 13px; font-weight: 600; color: var(--c-ink); background: #f6f8fb; border: 1.5px solid transparent; border-radius: 10px; }
.slot small { font-size: 10px; font-weight: 400; color: var(--c-sub); }
.slot.on { color: var(--c-primary); background: #fff6ee; border-color: var(--c-primary); }
.slot:disabled { color: #b6bfcc; background: #f1f3f6; }
.summary { display: flex; flex-direction: column; gap: 4px; background: #fff6ee; }
.summary b { color: var(--c-primary); }
.cta { position: absolute; right: 0; bottom: 0; left: 0; z-index: 20; padding: 12px 16px 28px; background: rgba(255, 255, 255, 0.96); box-shadow: 0 -6px 18px rgba(30, 42, 66, 0.06); }
.submit { width: 100%; height: 46px; font-size: 15px; font-weight: 700; color: #fff; background: linear-gradient(135deg, #ff9b3d, var(--c-primary)); border-radius: 999px; box-shadow: 0 8px 20px rgba(255, 128, 24, 0.3); }
.submit:disabled { background: #c9d1dc; box-shadow: none; }
</style>
