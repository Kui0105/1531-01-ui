<script setup>
import { computed, inject, onMounted, ref } from 'vue'
import { actionLabel, recordLabel, statusTag, useAppointmentFlow } from '../useAppointmentFlow.js'
import { managerBookings } from '../managerBookings.js'
import { currentManager } from '../employee.js'
import BottomSheet from './BottomSheet.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import ScanRedeemSheet from './ScanRedeemSheet.vue'

const props = defineProps({ booking: { type: Object, required: true }, date: { type: String, default: '2026-12-10' } })
const nav = inject('nav')
const coaches = [
  { name: '林教练', rank: '高级康复师Ⅲ', avatar: '/assets/coach-lin.png' },
  { name: '赵教练', rank: '高级康复师Ⅱ', avatar: '/assets/coach-zhao.png' },
  { name: '陈教练', rank: '康复师Ⅱ', avatar: '/assets/coach-chen.png' },
  { name: '周店长', rank: '技术型店长', avatar: '/assets/coach-chen.png' },
]

const me = computed(() => currentManager())
const mine = computed(() => me.value.kind === '技术型店长' && props.booking.coach === me.value.name)
const { dialog, scanFor, noteFor, note, askStart, confirmDialog, openScan, confirmRedeem, fillRecord, submitNote } = useAppointmentFlow(nav)

const root = ref(null)
const host = ref(null)
const open = ref(false)
const chosen = ref('')
onMounted(() => { host.value = root.value?.closest('.screen') || null })

const day = computed(() => props.booking.d ?? Number(props.date.slice(-2)))
const shownDate = computed(() => (props.booking.d ? `2026-12-${String(props.booking.d).padStart(2, '0')}` : props.date))
const options = computed(() => coaches.map((c) => {
  const current = c.name === props.booking.coach
  const busy = !current && managerBookings.some((b) => b !== props.booking && b.d === day.value && b.time === props.booking.time && b.coach === c.name && b.status !== '已完成')
  return { ...c, current, busy, note: current ? '当前康复师' : busy ? '该时段已有预约' : '该时段空闲' }
}))
const canSave = computed(() => chosen.value && chosen.value !== props.booking.coach)

function openSheet() {
  chosen.value = props.booking.coach
  open.value = true
}
function confirm() {
  if (!canSave.value) return
  props.booking.coach = chosen.value
  open.value = false
  nav.toast(`已更换为${chosen.value}，已通知客户`)
}
</script>

<template>
  <article ref="root" class="bk">
    <div
      class="main"
      role="button"
      tabindex="0"
      style="cursor: pointer"
      :aria-label="`查看${booking.name}的${booking.svc}订单详情`"
      @click="nav.go('staffOrderDetail', { id: booking.id, src: 'm' })"
      @keydown.enter="nav.go('staffOrderDetail', { id: booking.id, src: 'm' })"
    >
      <img class="cover" :src="booking.img || '/assets/service-knee.png'" :alt="booking.svc" />
      <span class="info">
        <span class="top">
          <b class="t-14">{{ booking.name }}<span v-if="mine" class="tag tag-blue mine">我的</span></b>
          <span class="tag" :class="statusTag[booking.status]">{{ booking.status }}</span>
        </span>
        <span class="t-13 ellipsis">{{ booking.svc }}<template v-if="booking.dur"> · {{ booking.dur }}</template></span>
        <span class="t-12 muted num ellipsis">{{ shownDate }} {{ booking.time }} · {{ booking.coach }}</span>
        <span class="t-12 muted num ellipsis">{{ booking.id }}<template v-if="booking.redeemed"> · 已核销</template></span>
      </span>
    </div>

    <div v-if="mine && booking.status !== '已完成'" class="acts">
      <template v-if="booking.status === '待服务'">
        <button class="btn btn-line btn-sm" @click="nav.go('rehabRecord')">查看档案</button>
        <button class="btn btn-line btn-sm" aria-haspopup="dialog" @click="openSheet">更换康复师</button>
        <button class="btn btn-primary btn-sm" @click="askStart(booking)">{{ actionLabel(booking) }}</button>
      </template>
      <template v-else>
        <button v-if="booking.status === '服务中'" class="btn btn-ghost btn-sm" @click="fillRecord(booking)">{{ recordLabel(booking) }}</button>
        <button v-if="!booking.redeemed" class="btn btn-primary btn-sm" @click="openScan(booking)">核销订单</button>
      </template>
    </div>
    <div v-else class="acts">
      <button class="btn btn-line btn-sm" @click="nav.go('rehabRecord')">查看档案</button>
      <button v-if="booking.status === '待服务'" class="btn btn-ghost btn-sm" aria-haspopup="dialog" @click="openSheet">更换康复师</button>
      <button v-if="booking.status !== '已完成' && !booking.redeemed" class="btn btn-primary btn-sm" @click="openScan(booking)">扫码核销</button>
    </div>

    <Teleport v-if="host" :to="host">
      <BottomSheet :open="open" title="更换康复师" @close="open = false">
        <div class="sum">
          <b class="t-14">{{ booking.name }} · {{ booking.svc }}</b>
          <span class="t-12 muted num">{{ shownDate }} {{ booking.time }}<template v-if="booking.dur"> · {{ booking.dur }}</template></span>
        </div>
        <div class="list" role="radiogroup" aria-label="选择康复师">
          <button
            v-for="c in options"
            :key="c.name"
            class="opt"
            role="radio"
            :aria-checked="chosen === c.name"
            :disabled="c.busy"
            :class="{ on: chosen === c.name }"
            @click="chosen = c.name"
          >
            <img class="av" :src="c.avatar" alt="" />
            <span class="meta">
              <b class="t-14">{{ c.name }}</b>
              <span class="t-12 muted">{{ c.rank }} · {{ c.note }}</span>
            </span>
            <span class="radio" aria-hidden="true"></span>
          </button>
        </div>
        <p class="t-12 muted tip">更换后将同步通知客户与新康复师，原康复师该时段将释放。</p>
        <div class="foot">
          <button class="btn btn-line" @click="open = false">取消</button>
          <button class="btn btn-primary" :disabled="!canSave" @click="confirm">确认更换</button>
        </div>
      </BottomSheet>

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
          <textarea v-model="note.advice" rows="2" maxlength="200" placeholder="选填，客户可在康复档案中查看"></textarea>
        </label>
        <button class="btn btn-primary full" @click="submitNote">提交康复纪要</button>
      </BottomSheet>
    </Teleport>
  </article>
</template>

<style scoped>
.bk { display: flex; flex-direction: column; gap: 12px; }
.main { display: flex; gap: 12px; }
.cover { flex: none; width: 76px; height: 76px; object-fit: cover; border-radius: 12px; }
.info { display: flex; flex: 1; flex-direction: column; gap: 5px; min-width: 0; line-height: 1.4; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.mine { margin-left: 6px; vertical-align: 1px; }
.acts { display: flex; justify-content: flex-end; gap: 8px; padding-top: 12px; box-shadow: inset 0 1px 0 var(--c-line); }

.sum { display: flex; flex-direction: column; gap: 4px; padding: 12px; border-radius: 12px; background: #f6f8fb; line-height: 1.4; }
.list { display: flex; flex-direction: column; gap: 8px; }
.opt { display: flex; align-items: center; gap: 12px; padding: 10px 12px; text-align: left; border: 1px solid transparent; border-radius: 12px; background: #f6f8fb; }
.opt.on { border-color: var(--c-orange, #ff8a1f); background: #fff6ec; }
.opt:disabled { opacity: 0.45; }
.av { flex: none; width: 40px; height: 40px; object-fit: cover; border-radius: 50%; }
.meta { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; line-height: 1.4; }
.radio { flex: none; width: 18px; height: 18px; border: 1.5px solid #c7cdd6; border-radius: 50%; }
.opt.on .radio { border: 5px solid var(--c-orange, #ff8a1f); }
.tip { line-height: 1.5; }
.foot { display: flex; gap: 10px; }
.foot .btn { flex: 1; height: 44px; }
.foot .btn:disabled { opacity: 0.5; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field textarea { width: 100%; padding: 10px 12px; font: inherit; font-size: 14px; line-height: 1.5; resize: none; border: 1px solid var(--c-line); border-radius: 12px; background: #f7f9fc; }
</style>
