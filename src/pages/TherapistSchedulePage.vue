<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import BottomSheet from '../components/BottomSheet.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import AppointmentCard from '../components/AppointmentCard.vue'
import AppointmentFlowOverlays from '../components/AppointmentFlowOverlays.vue'
import { currentTherapist } from '../employee.js'
import { appointments, iiAppointments, iiStores, iiShifts, iiShiftOf } from '../therapist.js'
import { useAppointmentFlow } from '../useAppointmentFlow.js'

const nav = inject('nav')
const route = useRoute()
const me = computed(() => currentTherapist())
const isII = computed(() => me.value.kind === '康复师Ⅱ')
const labels = ['一', '二', '三', '四', '五', '六', '日']
const weekOf = (start, restWeekend) => Array.from({ length: 7 }, (_, i) => ({ d: start + i, w: labels[i], off: restWeekend && i >= 5 }))
const weeks = ref({ 本周: weekOf(7, true), 下周: weekOf(14, true) })
const iiWeeks = { 本周: weekOf(7), 下周: weekOf(14), 下下周: weekOf(21) }
const weekNames = computed(() => (isII.value ? ['本周', '下周', '下下周'] : ['本周', '下周']))
const week = ref('本周')
const days = computed(() =>
  isII.value ? iiWeeks[week.value].map((d) => ({ ...d, off: iiShiftOf(d.d) === '休息' })) : weeks.value[week.value],
)
const rangeText = computed(() => `12/${days.value[0].d} - 12/${days.value[6].d}`)
const active = ref(Number(route.query.d) || 10)
const activeDay = computed(() => days.value.find((d) => d.d === active.value) || days.value[0])
const shift = computed(() => iiShiftOf(active.value))
const dayTag = (d) => (isII.value ? (iiShiftOf(d.d) === '未安排' ? '待排班' : '已排班') : d.off ? '休息' : '上班')
const tab = ref(route.query.tab === '预约服务' ? '预约服务' : '预约时段')

const legend = [
  { k: 'free', t: '空闲' }, { k: 'busy', t: '忙碌' }, { k: 'used', t: '占用' }, { k: 'rest', t: '休息' },
]
const label = { ...Object.fromEntries(legend.map((l) => [l.k, l.t])), none: '未排班' }
const occupied = ref({ '10-11:30': true })
const bookedMap = { '10:00': 'busy', '14:00': 'busy', '15:30': 'busy' }
const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
const dayAppointments = computed(() => (isII.value ? iiAppointments : appointments).filter((a) => a.d === active.value))
function iiBusy(t) {
  const m = toMin(t)
  return dayAppointments.value.some((a) => a.status !== '已取消' && m < toMin(a.time) + (parseInt(a.dur) || 30) && m + 30 > toMin(a.time))
}
const slots = computed(() =>
  Array.from({ length: 24 }, (_, i) => {
    const t = `${String(9 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
    const key = `${active.value}-${t}`
    let k = 'free'
    if (isII.value) {
      if (shift.value === '休息') k = 'rest'
      else if (shift.value === '未安排') k = 'none'
      else if (iiBusy(t)) k = 'busy'
      else if (occupied.value[key]) k = 'used'
    } else if (activeDay.value.off) k = 'rest'
    else if (occupied.value[key]) k = 'used'
    else if (active.value === 10 && bookedMap[t]) k = bookedMap[t]
    return { t, k, key, disabled: k === 'busy' || (isII.value && (k === 'rest' || k === 'none')) }
  }),
)
const filters = ['全部', '待服务', '服务中', '待核销', '已完成']
const filter = ref(filters.includes(route.query.status) ? route.query.status : '全部')
const filterCount = (f) => (f === '全部' ? dayAppointments.value.length : dayAppointments.value.filter((a) => a.status === f).length)
const shownAppointments = computed(() => (filter.value === '全部' ? dayAppointments.value : dayAppointments.value.filter((a) => a.status === filter.value)))
const dateText = computed(() => `2026-12-${String(active.value).padStart(2, '0')}`)
const flow = useAppointmentFlow(nav)
const { askStart, openScan, fillRecord, fillSummary, copyLink, openUpload } = flow
const openArchive = (a) => nav.go('therapistCustomerOrders', { id: a.customerId })

function selectWeek(w) {
  week.value = w
  if (isII.value) active.value = w === '本周' ? 10 : iiWeeks[w][0].d
  else active.value = weeks.value[w].find((d) => !d.off)?.d ?? weeks.value[w][0].d
}

const shiftOpen = ref(false)
function saveShift(value) {
  if (week.value !== '下下周') return nav.toast('请选择下下周日期')
  if (iiShiftOf(active.value) !== value && dayAppointments.value.some((a) => a.status !== '已取消')) {
    return nav.toast('当日已有预约，请先处理预约')
  }
  iiShifts[active.value] = value
  shiftOpen.value = false
  nav.toast('排班已保存')
}
function toggleSlot(s) {
  if (s.disabled) return
  if (s.k === 'rest') return nav.toast('休息日不可调整时段')
  slotConfirm.value = s
}
const slotConfirm = ref(null)
const dayLabel = computed(() => `12月${active.value}日 周${activeDay.value.w}`)
const slotWillOccupy = computed(() => !!slotConfirm.value && !occupied.value[slotConfirm.value.key])
function confirmSlot() {
  const s = slotConfirm.value
  occupied.value = { ...occupied.value, [s.key]: !occupied.value[s.key] }
  slotConfirm.value = null
  nav.toast(`${s.t} 已${occupied.value[s.key] ? '设为占用' : '恢复空闲'}`)
}

const restOpen = ref(false)
const draft = ref([])
function openRest() {
  draft.value = weeks.value['下周'].filter((d) => d.off).map((d) => d.d)
  restOpen.value = true
}
function toggleDraft(d) {
  if (draft.value.includes(d)) draft.value = draft.value.filter((x) => x !== d)
  else if (draft.value.length >= 5) nav.toast('每月最多设置 5 天休息日')
  else draft.value = [...draft.value, d]
}
function saveRest() {
  weeks.value['下周'].forEach((d) => (d.off = draft.value.includes(d.d)))
  restOpen.value = false
  nav.toast('休息日已更新')
}
</script>

<template>
  <AppScreen title="排班" tab="therapistSchedule" role="employee" :back="false">
    <div class="pad stack">
      <section class="card card-pad">
        <div class="between">
          <span><b class="t-15">{{ isII ? '跨门店排班' : `我的排班 · ${me.name}` }}</b><span class="t-12 muted num block">{{ rangeText }}</span></span>
          <div class="seg" role="tablist" aria-label="周次">
            <button v-for="w in weekNames" :key="w" role="tab" :aria-selected="week === w" :class="{ on: week === w }" @click="selectWeek(w)">{{ w }}</button>
          </div>
        </div>
        <div class="days">
          <button v-for="d in days" :key="d.d" class="day" :class="{ on: active === d.d, off: d.off, pending: dayTag(d) === '待排班' }" :aria-pressed="active === d.d" @click="active = d.d">
            <b class="num">{{ d.d }}</b><span>{{ d.w }}</span><small>{{ dayTag(d) }}</small>
          </button>
        </div>
        <template v-if="isII">
          <div class="shift">
            <span><span class="t-12 muted num block-0">2026-12-{{ String(active).padStart(2, '0') }} 排班</span><b class="t-14">{{ shift === '未安排' ? '待排班' : shift }}</b></span>
            <button v-if="week === '下下周'" class="btn btn-line btn-sm" @click="shiftOpen = true">设置排班</button>
          </div>
          <p class="t-12 muted tip">本周和下周排班已确定，可安排下下周的服务门店或休息。</p>
        </template>
        <template v-else>
          <button v-if="week === '下周'" class="btn btn-line full rest-btn" @click="openRest">设定 / 修改休息日</button>
          <p v-else class="t-12 muted tip">本周排班仅查看，可切换至下周设置休息日。</p>
        </template>
      </section>

      <div class="tabs" role="tablist" aria-label="排班内容">
        <button v-for="t in ['预约时段', '预约服务']" :key="t" role="tab" :aria-selected="tab === t" :class="{ on: tab === t }" @click="tab = t">
          {{ t }}<em v-if="t === '预约服务' && dayAppointments.length" class="cnt num">{{ dayAppointments.length }}</em>
        </button>
      </div>

      <section v-if="tab === '预约时段'" class="card card-pad">
        <div class="between">
          <b class="t-14 num">12 月 {{ active }} 日 · 周{{ activeDay.w }}</b>
          <div class="legend"><span v-for="l in legend" :key="l.k" class="t-12 muted lg"><i :class="l.k"></i>{{ l.t }}</span></div>
        </div>
        <div class="slots">
          <button v-for="s in slots" :key="s.t" class="slot num" :class="s.k" :disabled="s.disabled" :aria-label="`${s.t} ${label[s.k]}`" @click="toggleSlot(s)">
            {{ s.t }}<small>{{ label[s.k] }}</small>
          </button>
        </div>
        <p class="t-12 muted tip">
          {{ isII && shift === '未安排' ? '该日期尚未排班，请先设置服务门店后再调整时段。' : '点击空闲时段可设为占用，点击占用时段可恢复空闲，操作前需二次确认；忙碌时段已有客户预约。' }}
        </p>
      </section>

      <template v-else>
        <div class="chips" role="tablist" aria-label="预约状态">
          <button v-for="f in filters" :key="f" role="tab" class="chip" :class="{ on: filter === f }" :aria-selected="filter === f" @click="filter = f">
            {{ f }}<span v-if="filterCount(f)" class="num"> {{ filterCount(f) }}</span>
          </button>
        </div>
        <AppointmentCard
          v-for="a in shownAppointments"
          :key="a.id"
          class="card card-pad"
          :a="a"
          :src="isII ? 'ii' : 't'"
          :date="dateText"
          @archive="openArchive"
          @start="askStart"
          @record="fillRecord"
          @summary="fillSummary"
          @scan="openScan"
          @copy="copyLink"
          @upload="openUpload"
        />
        <p v-if="!shownAppointments.length" class="card empty t-13 muted">
          {{ activeDay.off ? '休息日暂无预约' : filter === '全部' ? '所选日期暂无预约服务' : `暂无${filter}的预约` }}
        </p>
      </template>
    </div>

    <template #overlay>
      <ConfirmDialog
        :open="!!slotConfirm"
        :title="slotWillOccupy ? '确认设为占用' : '确认取消占用'"
        :message="slotConfirm ? `${dayLabel} ${slotConfirm.t}\n${slotWillOccupy ? '设为占用后，客户将无法预约该时段。' : '取消占用后，该时段将恢复为空闲，客户可预约。'}` : ''"
        :confirm-text="slotWillOccupy ? '设为占用' : '取消占用'"
        @cancel="slotConfirm = null"
        @confirm="confirmSlot"
      />
      <AppointmentFlowOverlays :flow="flow" :toast="nav.toast" />
      <BottomSheet :open="shiftOpen" title="设置门店排班" @close="shiftOpen = false">
        <p class="t-12 muted">2026-12-{{ String(active).padStart(2, '0') }} 请选择当天所在门店或休息</p>
        <button v-for="s in iiStores" :key="s" class="btn btn-block" :class="shift === s ? 'btn-primary' : 'btn-line'" @click="saveShift(s)">{{ s }}</button>
        <button class="btn btn-block" :class="shift === '休息' ? 'btn-primary' : 'btn-ghost'" @click="saveShift('休息')">休息</button>
      </BottomSheet>
      <BottomSheet :open="restOpen" title="设定下周休息日" @close="restOpen = false">
        <p class="t-12 muted">每月最多设置 5 天休息日，已选 {{ draft.length }} 天</p>
        <div class="days">
          <button v-for="d in weeks['下周']" :key="d.d" class="day" :class="{ on: draft.includes(d.d) }" :aria-pressed="draft.includes(d.d)" @click="toggleDraft(d.d)">
            <b class="num">{{ d.d }}</b><span>{{ d.w }}</span><small>{{ draft.includes(d.d) ? '休息' : '上班' }}</small>
          </button>
        </div>
        <button class="btn btn-primary full" @click="saveRest">保存</button>
      </BottomSheet>
    </template>
  </AppScreen>
</template>

<style scoped>
.block { display: block; margin-top: 3px; }
.full { width: 100%; }
.seg { display: flex; padding: 3px; background: #f1f3f6; border-radius: 10px; }
.seg button { padding: 4px 12px; font-size: 12px; color: #6b7383; border-radius: 8px; }
.seg button.on { font-weight: 700; color: var(--c-ink); background: #fff; }
.days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-top: 12px; }
.day { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 0; font-size: 12px; background: #f7f9fc; border-radius: 12px; }
.day b { font-size: 16px; }
.day small { font-size: 10px; color: var(--c-blue); }
.day.off small { color: #9aa1ad; }
.day.on { color: #fff; background: var(--c-primary); }
.day.on small { color: #fff; }
.rest-btn { margin-top: 12px; }
.day.pending small { color: var(--c-primary-deep); }
.day.on.pending small { color: #fff; }
.shift { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; padding: 10px 12px; background: #f7f9fc; border-radius: 12px; }
.block-0 { display: block; margin-bottom: 2px; }
.none { color: #b4bac4; background: #f7f9fc; border: 1px dashed #dfe3ea; }
.tip { margin: 10px 0 0; line-height: 1.6; }
.tabs { display: flex; }
.tabs button { position: relative; display: flex; flex: 1; align-items: center; justify-content: center; gap: 4px; padding: 6px 0 10px; font-size: 15px; color: #6b7383; }
.tabs button.on { font-weight: 700; color: var(--c-ink); }
.tabs button.on::after { content: ''; position: absolute; bottom: 0; left: 50%; width: 20px; height: 3px; background: var(--c-primary); border-radius: 2px; transform: translateX(-50%); }
.cnt { min-width: 16px; padding: 0 4px; font-size: 10px; font-style: normal; line-height: 16px; color: #fff; background: var(--c-primary); border-radius: 8px; }
.legend { display: flex; gap: 8px; }
.lg { display: flex; align-items: center; gap: 3px; }
.lg i { width: 8px; height: 8px; border-radius: 2px; }
.slots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 12px; }
.slot { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 0; font-size: 13px; border-radius: 10px; }
.slot small { font-size: 10px; }
.slot:disabled { cursor: not-allowed; }
.free, i.free { color: var(--c-blue); background: var(--c-blue-soft); }
.busy, i.busy { color: var(--c-primary-deep); background: var(--c-primary-soft); }
.used, i.used { color: #fff; background: var(--c-primary); }
.rest, i.rest { color: #9aa1ad; background: #f1f3f6; }
.chips { display: flex; gap: 8px; padding: 4px 4px 14px; margin: -4px -4px -10px; overflow-x: auto; scrollbar-width: none; }
.chips::-webkit-scrollbar { display: none; }
.chip { flex: none; padding: 6px 12px; font-size: 12px; color: #6b7383; background: #fff; border-radius: 999px; }
.chip.on { font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); }
.empty { margin: 0; padding: 30px 0; text-align: center; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field textarea { width: 100%; padding: 10px 12px; font: inherit; font-size: 13px; line-height: 1.5; color: var(--c-ink); background: #f7f9fc; border: 0; border-radius: 12px; resize: none; }
.field textarea:focus { outline: 2px solid var(--c-primary-soft); }
</style>
