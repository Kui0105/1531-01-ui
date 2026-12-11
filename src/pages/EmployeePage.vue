<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import AppointmentCard from '../components/AppointmentCard.vue'
import AppointmentFlowOverlays from '../components/AppointmentFlowOverlays.vue'
import { currentTherapist, logoutEmployee } from '../employee.js'
import { appointments, iiAppointments } from '../therapist.js'
import { useAppointmentFlow } from '../useAppointmentFlow.js'

const nav = inject('nav')
const me = computed(() => currentTherapist())
const isII = computed(() => me.value.kind === '康复师Ⅱ')

const iiToday = computed(() => iiAppointments.filter((a) => a.d === 10))
const stats = computed(() =>
  isII.value
    ? [{ v: String(iiToday.value.length), l: '今日预约' }, { v: String(iiToday.value.filter((a) => a.status === '已完成').length), l: '今日完成' }]
    : [{ v: '11', l: '今日预约' }, { v: '0', l: '今日完成' }, { v: '100/120', l: '服务人次/目标' }, { v: 'A', l: '上月绩效' }],
)
const TODAY = 10
const todayList = computed(() => (isII.value ? iiToday.value : appointments.filter((a) => a.d === TODAY)))
const iiPending = computed(() => iiAppointments.filter((a) => a.status === '服务中'))
const iiMatchers = {
  note: (a) => !a.isEval && !a.isNutrition,
  summary: (a) => !a.isEval && a.needSummary && !a.summaryDone,
  assess: (a) => a.isEval && !a.isNutrition,
  nutrition: (a) => a.isNutrition,
}
const baseCounts = { note: 2, summary: 1, assess: 1 }
const todoDefs = [
  { t: '康复纪要待填写', k: 'note', desc: '我服务中的订单，需填写本次康复纪要', btn: '填写', status: '服务中' },
  { t: '康复小结待填写', k: 'summary', desc: '客户已完成阶段服务次数，需填写康复小结', btn: '填写', status: '服务中' },
  { t: '评估资料待填写', k: 'assess', desc: '我服务中的评估订单，需填写评估资料', btn: '填写', status: '服务中' },
  { t: '营养评估报告待上传', k: 'nutrition', desc: '营养评估订单，需上传评估报告', btn: '上传', status: '服务中', iiOnly: true },
  { t: '订单待核销', k: 'verify', desc: '服务已完成，待扫码核销订单', btn: '核销', status: '待核销' },
]
const todos = computed(() =>
  todoDefs
    .filter((t) => isII.value || !t.iiOnly)
    .map((t) => {
      let n
      if (t.k === 'verify') n = todayList.value.filter((a) => a.status === '待核销').length
      else n = isII.value ? iiPending.value.filter(iiMatchers[t.k]).length : baseCounts[t.k]
      return { ...t, n }
    }),
)
const goTodo = (t) => nav.go('therapistSchedule', { tab: '预约服务', d: TODAY, status: t.status })

const bookings = computed(() =>
  isII.value ? iiToday.value.filter((a) => a.status !== '已完成').slice(0, 3) : appointments.filter((a) => a.d === 10),
)
const rank = [
  { n: 1, name: '林教练', lv: '首席康复师', store: '静安运动康复中心', v: 118, img: '/assets/coach-lin.png' },
  { n: 2, name: '赵教练', lv: '高级康复师', store: '静安运动康复中心', v: 106, img: '/assets/coach-zhao.png' },
  { n: 3, name: '陈教练', lv: '高级康复师', store: '徐汇运动康复中心', v: 94, img: '/assets/coach-chen.png' },
]

const flow = useAppointmentFlow(nav, { src: () => (isII.value ? 'ii' : 't') })
const { askStart, openScan, fillRecord, fillSummary, copyLink, openUpload } = flow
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
        <div class="between"><h2 class="sec-title">待办事项</h2><span class="t-12 muted">{{ todos.reduce((a, t) => a + t.n, 0) }} 项待处理</span></div>
        <div v-for="t in todos" :key="t.t" class="todo">
          <span class="grow todo-main">
            <span class="todo-t"><b class="t-14">{{ t.t }}</b><span class="cnt num" :class="{ zero: !t.n }">{{ t.n }}</span></span>
            <span class="t-12 muted block todo-desc">{{ t.desc }}</span>
          </span>
          <button class="btn btn-ghost btn-sm" :disabled="!t.n" @click="goTodo(t)">{{ t.n ? t.btn : '已完成' }}</button>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">服务预约</h2><button class="t-12 muted" @click="nav.go('therapistSchedule')">查看全部 ›</button></div>
        <AppointmentCard
          v-for="b in bookings"
          :key="b.id"
          class="bk"
          :a="b"
          :src="isII ? 'ii' : 't'"
          date="2026-12-10"
          @archive="openArchive"
          @start="askStart"
          @record="fillRecord"
          @summary="fillSummary"
          @scan="openScan"
          @copy="copyLink"
          @upload="openUpload"
        />
        <p v-if="!bookings.length" class="t-13 muted empty">今日暂无待处理预约</p>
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
      <AppointmentFlowOverlays :flow="flow" :toast="nav.toast" />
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
.todo { display: flex; align-items: center; gap: 12px; padding: 12px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.todo-main { min-width: 0; }
.todo-t { display: flex; align-items: center; gap: 6px; }
.todo-desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.cnt { min-width: 18px; height: 18px; padding: 0 5px; font-size: 11px; line-height: 18px; text-align: center; color: #fff; background: var(--c-primary); border-radius: 9px; }
.cnt.zero { color: #8a93a3; background: #eef1f5; }
.todo .btn { flex: none; }
.todo .btn:disabled { opacity: 0.5; }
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
.empty { margin: 0; padding: 20px 0 4px; text-align: center; }
</style>
