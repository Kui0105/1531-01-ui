<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BottomSheet from '../components/BottomSheet.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { useRoute } from 'vue-router'
import BookingCard from '../components/ManagerBookingCard.vue'
import ScanRedeemSheet from '../components/ScanRedeemSheet.vue'
import { currentManager } from '../employee.js'

const nav = inject('nav')
const route = useRoute()
const me = computed(() => currentManager())
const showSlots = computed(() => me.value.kind === '技术型店长')
const staffList = computed(() => ['全部康复师', '林教练', '赵教练', '陈教练', me.value.name])
const staff = ref('全部康复师')
const staffOpen = ref(false)

const labels = ['一', '二', '三', '四', '五', '六', '日']
const weeks = ref({
  本周: [7, 8, 9, 10, 11, 12, 13].map((d, i) => ({ d, w: labels[i], rest: i === 6 })),
  下周: [14, 15, 16, 17, 18, 19, 20].map((d, i) => ({ d, w: labels[i], rest: i >= 5 })),
})
const week = ref('本周')
const days = computed(() => weeks.value[week.value])
const active = ref(10)
const activeDay = computed(() => days.value.find((d) => d.d === active.value) || days.value[0])
const tab = ref(showSlots.value && route.query.tab !== '预约服务' ? '预约时段' : '预约服务')
const filters = ['全部', '待服务', '服务中', '待核销', '已完成']
const filter = ref(filters.includes(route.query.status) ? route.query.status : '全部')

const legend = [
  { k: 'free', t: '空闲' }, { k: 'busy', t: '忙碌' }, { k: 'used', t: '占用' }, { k: 'rest', t: '休息' },
]
const label = Object.fromEntries(legend.map((l) => [l.k, l.t]))
const occupied = ref({})

const bookings = ref([
  { d: 10, id: 'SO2026102501', name: '张女士', svc: '膝关节运动康复', dur: '50 分钟', used: 2, total: 10, time: '10:00', coach: '林教练', status: '待服务', img: '/assets/service-knee.png' },
  { d: 10, id: 'SO2026110202', name: '李先生', svc: '运动损伤评估', dur: '60 分钟', used: 2, total: 10, time: '14:00', coach: '林教练', status: '待服务', img: '/assets/service-injury.png' },
  { d: 10, id: 'SO2026110203', name: '李先生', svc: '运动损伤评估', dur: '60 分钟', used: 2, total: 10, time: '15:30', coach: '赵教练', status: '待服务', img: '/assets/service-injury.png' },
  { d: 10, id: 'SO2026110205', name: '王女士', svc: '颈肩腰放松疗程', dur: '50 分钟', used: 2, total: 10, time: '16:00', coach: '陈教练', status: '服务中', img: '/assets/service-back.png' },
  { d: 10, id: 'SO2026110207', name: '张女士', svc: '膝关节运动康复', dur: '50 分钟', used: 2, total: 10, time: '17:30', coach: '林教练', status: '待核销', img: '/assets/service-knee.png' },
  { d: 11, id: 'SO2026110208', name: '赵同学', svc: '青少年运动脑科学评估', dur: '90 分钟', used: 2, total: 10, time: '10:00', coach: '赵教练', status: '待服务', img: '/assets/service-brain.png' },
  { d: 15, id: 'SO2026110209', name: '刘女士', svc: '青少年儿童营养评估', dur: '45 分钟', used: 2, total: 10, time: '11:00', coach: '陈教练', status: '待服务', img: '/assets/service-nutrition.png' },
])
const dayBookings = computed(() =>
  bookings.value.filter((b) => b.d === active.value && (staff.value === '全部康复师' || b.coach === staff.value)),
)
const filterCount = (f) => (f === '全部' ? dayBookings.value.length : dayBookings.value.filter((b) => b.status === f).length)
const shownBookings = computed(() => (filter.value === '全部' ? dayBookings.value : dayBookings.value.filter((b) => b.status === filter.value)))
const dateText = computed(() => `2026-12-${String(active.value).padStart(2, '0')}`)
const scanFor = ref(null)
function confirmRedeem() {
  const b = scanFor.value
  b.redeemed = true
  if (b.used < b.total) b.used++
  if (b.status === '待核销') b.status = '已完成'
  scanFor.value = null
  nav.toast(`订单 ${b.id} 已核销`)
}
const slots = computed(() => {
  const busy = new Set(dayBookings.value.map((b) => b.time))
  return Array.from({ length: 24 }, (_, i) => {
    const t = `${String(9 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
    const key = `${staff.value}-${active.value}-${t}`
    let k = 'free'
    if (activeDay.value.rest) k = 'rest'
    else if (busy.has(t)) k = 'busy'
    else if (occupied.value[key]) k = 'used'
    return { t, k, key }
  })
})

function selectWeek(w) {
  week.value = w
  active.value = weeks.value[w].find((d) => !d.rest)?.d ?? weeks.value[w][0].d
}
function chooseStaff(s) {
  staff.value = s
  staffOpen.value = false
  nav.toast(`已切换至 ${s}`)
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
  draft.value = weeks.value['下周'].filter((d) => d.rest).map((d) => d.d)
  restOpen.value = true
}
function toggleDraft(d) {
  if (draft.value.includes(d)) draft.value = draft.value.filter((x) => x !== d)
  else if (draft.value.length >= 5) nav.toast('每月最多设置 5 天休息日')
  else draft.value = [...draft.value, d]
}
function saveRest() {
  weeks.value['下周'].forEach((d) => (d.rest = draft.value.includes(d.d)))
  restOpen.value = false
  nav.toast('休息日已更新')
}
</script>

<template>
  <AppScreen title="排班" tab="managerSchedule" role="manager" :back="false">
    <div class="pad stack">
      <section class="card card-pad">
        <div class="between">
          <span><b class="t-15">门店排班 · {{ staff }}</b><span class="t-12 muted num block">{{ week === '本周' ? '12/7 - 12/13' : '12/14 - 12/20' }} · {{ me.store }}</span></span>
          <button class="btn btn-line btn-sm" @click="staffOpen = true">切换康复师</button>
        </div>
        <div class="between wk">
          <span class="t-12 muted">选择日期查看时段与预约</span>
          <div class="seg" role="tablist" aria-label="周次">
            <button v-for="w in ['本周', '下周']" :key="w" role="tab" :aria-selected="week === w" :class="{ on: week === w }" @click="selectWeek(w)">{{ w }}</button>
          </div>
        </div>
        <div class="days">
          <button v-for="d in days" :key="d.d" class="day" :class="{ on: active === d.d, rest: d.rest }" :aria-pressed="active === d.d" @click="active = d.d">
            <b class="num">{{ d.d }}</b><span>{{ d.w }}</span><small>{{ d.rest ? '休息' : '上班' }}</small>
          </button>
        </div>
        <button v-if="week === '下周'" class="btn btn-line full rest-btn" @click="openRest">设定 / 修改休息日</button>
        <p v-else class="t-12 muted note">本周排班仅查看，可切换至下周设置休息日。</p>
      </section>

      <div v-if="showSlots" class="tabs" role="tablist" aria-label="排班内容">
        <button v-for="t in ['预约时段', '预约服务']" :key="t" role="tab" :aria-selected="tab === t" :class="{ on: tab === t }" @click="tab = t">
          {{ t }}<em v-if="t === '预约服务' && dayBookings.length" class="cnt num">{{ dayBookings.length }}</em>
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
      </section>

      <template v-else>
        <div class="toolbar">
          <b class="t-15">预约服务</b><span class="t-12 muted num"> · 12 月 {{ active }} 日 周{{ activeDay.w }}</span>
        </div>
        <div class="chips" role="tablist" aria-label="预约状态">
          <button v-for="f in filters" :key="f" role="tab" class="chip" :class="{ on: filter === f }" :aria-selected="filter === f" @click="filter = f">
            {{ f }}<span v-if="filterCount(f)" class="num"> {{ filterCount(f) }}</span>
          </button>
        </div>
        <BookingCard v-for="b in shownBookings" :key="b.id" class="card card-pad" :booking="b" :date="dateText" @scan="scanFor = b" />
        <p v-if="!shownBookings.length" class="card empty t-13 muted">
          {{ activeDay.rest ? '休息日暂无预约' : filter === '全部' ? '所选日期暂无预约服务' : `暂无${filter}的预约` }}
        </p>
      </template>
    </div>

    <template #overlay>
      <div class="fab">
        <button class="fab-btn" @click="nav.go('managerAttendance', { d: active })">
          <span aria-hidden="true">☷</span>出勤列表
        </button>
        <button class="fab-btn primary" @click="nav.toast('已打开代客下单')">
          <span aria-hidden="true">＋</span>代客下单
        </button>
      </div>
      <ScanRedeemSheet :appointment="scanFor" @close="scanFor = null" @confirm="confirmRedeem" />
      <ConfirmDialog
        :open="!!slotConfirm"
        :title="slotWillOccupy ? '确认设为占用' : '确认取消占用'"
        :message="slotConfirm ? `${dayLabel} ${slotConfirm.t}\n${slotWillOccupy ? '设为占用后，客户将无法预约该时段。' : '取消占用后，该时段将恢复为空闲，客户可预约。'}` : ''"
        :confirm-text="slotWillOccupy ? '设为占用' : '取消占用'"
        @cancel="slotConfirm = null"
        @confirm="confirmSlot"
      />
      <BottomSheet :open="staffOpen" title="切换康复师" @close="staffOpen = false">
        <div class="staff">
          <button v-for="s in staffList" :key="s" class="opt" :class="{ on: staff === s }" :aria-pressed="staff === s" @click="chooseStaff(s)">{{ s }}</button>
        </div>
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
.wk { margin-top: 12px; }
.seg { display: flex; padding: 3px; background: #f1f3f6; border-radius: 10px; }
.seg button { padding: 4px 12px; font-size: 12px; color: #6b7383; border-radius: 8px; }
.seg button.on { font-weight: 700; color: var(--c-ink); background: #fff; }
.days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-top: 12px; }
.day { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 0; font-size: 12px; background: #f7f9fc; border-radius: 12px; }
.day b { font-size: 16px; }
.day small { font-size: 10px; color: var(--c-blue); }
.day.rest small { color: #9aa1ad; }
.day.on { color: #fff; background: var(--c-primary); }
.day.on small { color: #fff; }
.rest-btn { margin-top: 12px; }
.note { margin: 10px 0 0; }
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
.empty { margin: 0; padding: 30px 0; text-align: center; }
.toolbar { padding: 4px 2px 0; }
.pad { padding-bottom: 72px; }
.fab { position: absolute; right: 16px; bottom: 112px; z-index: 20; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
.fab-btn { display: flex; align-items: center; gap: 6px; padding: 10px 16px; font-size: 13px; font-weight: 700; color: var(--c-ink); background: #fff; border-radius: 999px; box-shadow: 0 6px 18px rgba(30, 42, 66, 0.16); }
.fab-btn span { font-size: 14px; color: var(--c-primary); }
.fab-btn.primary { color: #fff; background: linear-gradient(135deg, #ff9b3d, var(--c-primary)); box-shadow: 0 8px 20px rgba(255, 128, 24, 0.35); }
.fab-btn.primary span { color: #fff; }
.chips { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.chips::-webkit-scrollbar { display: none; }
.chip { flex: none; padding: 6px 12px; font-size: 12px; color: #6b7383; background: #fff; border-radius: 999px; }
.chip.on { font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); }
.staff { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.opt { padding: 12px; font-size: 14px; border: 1px solid var(--c-line); border-radius: 12px; background: #fff; }
.opt.on { color: var(--c-primary-deep); border-color: var(--c-primary); background: #fff8f1; }
</style>
