<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BottomSheet from '../components/BottomSheet.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import AppointmentCard from '../components/AppointmentCard.vue'
import ScanRedeemSheet from '../components/ScanRedeemSheet.vue'
import { currentTherapist } from '../employee.js'
import { appointments } from '../therapist.js'
import { useAppointmentFlow } from '../useAppointmentFlow.js'

const nav = inject('nav')
const me = computed(() => currentTherapist())
const labels = ['一', '二', '三', '四', '五', '六', '日']
const weeks = ref({
  本周: [7, 8, 9, 10, 11, 12, 13].map((d, i) => ({ d, w: labels[i], off: i >= 5 })),
  下周: [14, 15, 16, 17, 18, 19, 20].map((d, i) => ({ d, w: labels[i], off: i >= 5 })),
})
const week = ref('本周')
const days = computed(() => weeks.value[week.value])
const active = ref(10)
const activeDay = computed(() => days.value.find((d) => d.d === active.value) || days.value[0])
const tab = ref('预约时段')

const legend = [
  { k: 'free', t: '空闲' }, { k: 'busy', t: '忙碌' }, { k: 'used', t: '占用' }, { k: 'rest', t: '休息' },
]
const label = Object.fromEntries(legend.map((l) => [l.k, l.t]))
const occupied = ref({ '10-11:30': true })
const bookedMap = { '10:00': 'busy', '14:00': 'busy', '15:30': 'busy' }
const slots = computed(() =>
  Array.from({ length: 24 }, (_, i) => {
    const t = `${String(9 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
    const key = `${active.value}-${t}`
    let k = 'free'
    if (activeDay.value.off) k = 'rest'
    else if (occupied.value[key]) k = 'used'
    else if (active.value === 10 && bookedMap[t]) k = bookedMap[t]
    return { t, k, key }
  }),
)
const dayAppointments = computed(() => appointments.filter((a) => a.d === active.value))
const filters = ['全部', '待服务', '服务中', '待核销', '已完成']
const filter = ref('全部')
const filterCount = (f) => (f === '全部' ? dayAppointments.value.length : dayAppointments.value.filter((a) => a.status === f).length)
const shownAppointments = computed(() => (filter.value === '全部' ? dayAppointments.value : dayAppointments.value.filter((a) => a.status === filter.value)))
const dateText = computed(() => `2026-12-${String(active.value).padStart(2, '0')}`)
const { dialog, scanFor, noteFor, note, askStart, confirmDialog, openScan, confirmRedeem, fillRecord, submitNote } = useAppointmentFlow(nav)
const openArchive = (a) => nav.go('therapistCustomerOrders', { id: a.customerId })

function selectWeek(w) {
  week.value = w
  active.value = weeks.value[w].find((d) => !d.off)?.d ?? weeks.value[w][0].d
}
function toggleSlot(s) {
  if (s.k === 'busy') return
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
          <span><b class="t-15">我的排班 · {{ me.name }}</b><span class="t-12 muted num block">{{ week === '本周' ? '12/7 - 12/13' : '12/14 - 12/20' }}</span></span>
          <div class="seg" role="tablist" aria-label="周次">
            <button v-for="w in ['本周', '下周']" :key="w" role="tab" :aria-selected="week === w" :class="{ on: week === w }" @click="selectWeek(w)">{{ w }}</button>
          </div>
        </div>
        <div class="days">
          <button v-for="d in days" :key="d.d" class="day" :class="{ on: active === d.d, off: d.off }" :aria-pressed="active === d.d" @click="active = d.d">
            <b class="num">{{ d.d }}</b><span>{{ d.w }}</span><small>{{ d.off ? '休息' : '上班' }}</small>
          </button>
        </div>
        <button v-if="week === '下周'" class="btn btn-line full rest-btn" @click="openRest">设定 / 修改休息日</button>
        <p v-else class="t-12 muted tip">本周排班仅查看，可切换至下周设置休息日。</p>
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
          <button v-for="s in slots" :key="s.t" class="slot num" :class="s.k" :disabled="s.k === 'busy'" :aria-label="`${s.t} ${label[s.k]}`" @click="toggleSlot(s)">
            {{ s.t }}<small>{{ label[s.k] }}</small>
          </button>
        </div>
        <p class="t-12 muted tip">点击空闲时段可设为占用，点击占用时段可恢复空闲，操作前需二次确认；忙碌时段已有客户预约。</p>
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
          :date="dateText"
          @archive="openArchive"
          @start="askStart"
          @record="fillRecord"
          @scan="openScan"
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
      <ConfirmDialog
        :open="!!dialog"
        :title="dialog?.title"
        :message="dialog?.message"
        :confirm-text="dialog?.confirmText"
        @cancel="dialog = null"
        @confirm="confirmDialog"
      />
      <ScanRedeemSheet :appointment="scanFor" @close="scanFor = null" @confirm="confirmRedeem" />
      <BottomSheet :open="!!noteFor" title="填写康复纪要" @close="noteFor = null">
        <p v-if="noteFor" class="t-12 muted">{{ noteFor.name }} · {{ noteFor.svc }} · {{ noteFor.dur }}</p>
        <label class="field">
          <span class="t-13"><b>本次康复内容</b> <span class="t-orange">*</span></span>
          <textarea v-model="note.content" rows="3" maxlength="300" placeholder="记录本次手法、训练动作与客户反馈"></textarea>
        </label>
        <label class="field">
          <span class="t-13"><b>居家训练建议</b></span>
          <textarea v-model="note.advice" rows="2" maxlength="200" placeholder="选填，同步至客户康复档案"></textarea>
        </label>
        <button class="btn btn-primary btn-block" @click="submitNote">提交康复纪要</button>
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
.chips { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.chips::-webkit-scrollbar { display: none; }
.chip { flex: none; padding: 6px 12px; font-size: 12px; color: #6b7383; background: #fff; border-radius: 999px; }
.chip.on { font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); }
.empty { margin: 0; padding: 30px 0; text-align: center; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field textarea { width: 100%; padding: 10px 12px; font: inherit; font-size: 13px; line-height: 1.5; color: var(--c-ink); background: #f7f9fc; border: 0; border-radius: 12px; resize: none; }
.field textarea:focus { outline: 2px solid var(--c-primary-soft); }
</style>
