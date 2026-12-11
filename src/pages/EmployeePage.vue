<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import BottomSheet from '../components/BottomSheet.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import AppointmentCard from '../components/AppointmentCard.vue'
import ScanRedeemSheet from '../components/ScanRedeemSheet.vue'
import { currentTherapist, logoutEmployee } from '../employee.js'
import { appointments } from '../therapist.js'
import { useAppointmentFlow } from '../useAppointmentFlow.js'

const nav = inject('nav')
const me = computed(() => currentTherapist())
const isII = computed(() => me.value.kind === '康复师Ⅱ')

const stats = computed(() =>
  isII.value
    ? [{ v: '6', l: '今日预约' }, { v: '1', l: '今日完成' }]
    : [{ v: '11', l: '今日预约' }, { v: '0', l: '今日完成' }, { v: '100/120', l: '服务人次/目标' }, { v: 'A', l: '上月绩效' }],
)
const baseTodos = [
  { t: '康复纪要待填写', n: 2 },
  { t: '康复小结待填写', n: 1 },
  { t: '评估资料待填写', n: 1 },
]
const todos = ref(isII.value ? [...baseTodos.map((t) => ({ ...t })), { t: '营养评估报告待上传', n: 1, view: true }] : baseTodos.map((t) => ({ ...t })))

const iiBookings = ref([
  { id: 'SO2026110301', name: '赵同学', customerId: 'C001', svc: '青少年儿童营养评估', dur: '45 分钟', time: '09:30', img: '/assets/service-nutrition.png', isEval: true, status: '待服务', redeemed: false, total: 1, used: 0 },
  { id: 'SO2026110302', name: '刘女士', customerId: 'C003', svc: '颈肩腰放松疗程', dur: '50 分钟', time: '11:00', img: '/assets/service-back.png', isEval: false, status: '待服务', redeemed: false, total: 10, used: 4 },
])
const bookings = computed(() => (isII.value ? iiBookings.value : appointments.filter((a) => a.d === 10)))
const rank = [
  { n: 1, name: '林教练', lv: '首席康复师', store: '静安运动康复中心', v: 118, img: '/assets/coach-lin.png' },
  { n: 2, name: '赵教练', lv: '高级康复师', store: '静安运动康复中心', v: 106, img: '/assets/coach-zhao.png' },
  { n: 3, name: '陈教练', lv: '高级康复师', store: '徐汇运动康复中心', v: 94, img: '/assets/coach-chen.png' },
]

function fill(t) {
  if (t.view) return nav.toast('已打开营养评估报告上传')
  if (t.n > 0) t.n--
  nav.toast(`已打开${t.t.replace('待填写', '')}表单`)
}
const { dialog, scanFor, noteFor, note, askStart, confirmDialog, openScan, confirmRedeem, fillRecord, submitNote } = useAppointmentFlow(nav, {
  onNoteSubmitted: () => {
    const todo = todos.value.find((t) => t.t === '康复纪要待填写')
    if (todo && todo.n > 0) todo.n--
  },
})
const openArchive = (b) => nav.go('therapistCustomerOrders', { id: b.customerId })
function logout() {
  logoutEmployee()
  nav.toast('已退出员工端')
  setTimeout(() => nav.replace('employeeLogin'), 500)
}
</script>

<template>
  <AppScreen title="工作台" tab="employee" role="employee" :back="false">
    <div class="pad stack">
      <section class="card card-pad me">
        <img class="ava" :src="me.avatar" :alt="`${me.name}头像`" />
        <span class="grow">
          <b class="t-16">{{ me.name }}</b> <span class="tag tag-blue">{{ me.rank }}</span>
          <span class="t-12 muted block">{{ isII ? me.shift : `${me.kind} · ${me.store}` }}</span>
        </span>
        <button class="t-12 muted" @click="logout">退出</button>
      </section>

      <button v-if="!isII" class="card card-pad peer" @click="nav.go('therapistPeerTask')">
        <span class="ti"><Icon name="user" :size="16" /></span>
        <span class="grow"><b class="t-14">互评任务</b> <span class="tag">3 人待评</span><span class="t-12 muted block">2026 年 10 月门店协作互评</span></span>
        <Icon name="right" :size="14" />
      </button>

      <section class="card card-pad">
        <div class="between">
          <span><h2 class="sec-title">数据概览</h2><span class="t-12 muted num">2026-12-10</span></span>
          <span class="tag tag-blue">{{ me.kind }}</span>
        </div>
        <div class="stats" :style="{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }">
          <div v-for="s in stats" :key="s.l" class="stat"><b class="num">{{ s.v }}</b><span class="t-12 muted">{{ s.l }}</span></div>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">待办事项</h2><span class="tag">{{ todos.reduce((a, t) => a + t.n, 0) }} 项</span></div>
        <div v-for="t in todos" :key="t.t" class="row todo">
          <span class="ti"><Icon name="file" :size="16" /></span>
          <span class="grow"><b class="t-14">{{ t.t }}</b><span class="t-12 muted block">{{ t.n }} 项待处理</span></span>
          <button class="btn btn-ghost btn-sm" :disabled="!t.n" @click="fill(t)">{{ !t.n ? '已完成' : t.view ? '查看' : '填写' }}</button>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">服务预约</h2><button class="t-12 muted" @click="nav.go('therapistSchedule')">查看全部 ›</button></div>
        <AppointmentCard
          v-for="b in bookings"
          :key="b.id"
          class="bk"
          :a="b"
          date="2026-12-10"
          @archive="openArchive"
          @start="askStart"
          @record="fillRecord"
          @scan="openScan"
        />
      </section>

      <template v-if="!isII">
        <section class="card card-pad">
          <div class="between"><h2 class="sec-title">服务排行 TOP3</h2><span class="t-12 muted">全平台 · 本月人次</span></div>
          <div v-for="r in rank" :key="r.n" class="row rk">
            <b class="no num" :class="`n${r.n}`">{{ r.n }}</b>
            <img class="rk-ava" :src="r.img" :alt="`${r.name}头像`" />
            <span class="grow"><b class="t-14">{{ r.name }}</b> <span class="t-12 muted">{{ r.lv }}</span><span class="t-12 muted block">{{ r.store }}</span></span>
            <b class="num t-orange">{{ r.v }}<small class="muted"> 人次</small></b>
          </div>
        </section>
      </template>
    </div>

    <template #overlay>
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
    </template>
  </AppScreen>
</template>

<style scoped>
.me { display: flex; align-items: center; gap: 12px; }
.ava { width: 48px; height: 48px; object-fit: cover; object-position: center 15%; border-radius: 50%; background: var(--c-blue-soft); }
.block { display: block; margin-top: 3px; }
.stats { display: grid; gap: 6px; margin-top: 12px; }
.stat { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 0; background: #f7f9fc; border-radius: 12px; }
.stat b { font-size: 17px; }
.stat span { font-size: 11px; }
.todo { gap: 10px; padding: 10px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.todo:last-child { box-shadow: none; padding-bottom: 0; }
.ti { display: grid; place-items: center; flex: none; width: 32px; height: 32px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 10px; }
.bk { padding: 12px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.bk:last-child { box-shadow: none; padding-bottom: 0; }
.rk { gap: 10px; padding: 10px 0; }
.rk-ava { flex: none; width: 40px; height: 40px; object-fit: cover; object-position: center 15%; border-radius: 50%; background: #eef3fa; }
.no { display: grid; place-items: center; flex: none; width: 22px; height: 22px; font-size: 12px; color: #6b7383; background: #f1f3f6; border-radius: 7px; }
.no.n1 { color: #fff; background: var(--c-primary); }
.no.n2 { color: #fff; background: var(--c-blue); }
.peer { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field textarea { width: 100%; padding: 10px 12px; font: inherit; font-size: 13px; line-height: 1.5; color: var(--c-ink); background: #f7f9fc; border: 0; border-radius: 12px; resize: none; }
.field textarea:focus { outline: 2px solid var(--c-primary-soft); }
.peer svg { color: #b0b6c0; }
button:disabled { opacity: 0.5; }
</style>
