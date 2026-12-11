<script setup>
import { computed, inject } from 'vue'
import { managerBookings, sortByTime } from '../managerBookings.js'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import BookingCard from '../components/ManagerBookingCard.vue'
import { currentManager, logoutEmployee } from '../employee.js'
import { pendingRetests } from '../managerRetests.js'

const nav = inject('nav')
const stats = [
  { v: '32', l: '今日预约' },
  { v: '0', l: '今日完成' },
  { v: '¥8,600', l: '今日营收' },
  { v: '¥12,400', l: '今日产值' },
]
const goals = [
  { l: '月营收', v: 76000, goal: 100000 },
  { l: '月产值', v: 83000, goal: 100000 },
]
const me = computed(() => currentManager())
const technical = computed(() => me.value.kind === '技术型店长')
const TODAY = 10
const today = computed(() => managerBookings.filter((b) => b.d === TODAY))
const isMine = (b) => technical.value && b.coach === me.value.name
const scheduleQuery = (status) => ({ tab: '预约服务', d: TODAY, status })
const todos = computed(() => {
  const mine = today.value.filter(isMine)
  const list = [
    { t: '订单待核销', desc: '服务已完成，待扫码核销订单', n: today.value.filter((b) => b.status === '待核销').length, btn: '核销', go: 'managerSchedule', q: scheduleQuery('待核销') },
    { t: '客户复测待处理', desc: '客户已到复测节点，请提醒预约复测', n: pendingRetests(), btn: '查看', go: 'managerRetest' },
  ]
  if (technical.value) {
    list.push(
      { t: '康复纪要待填写', desc: '我服务中的订单，需填写本次康复纪要', n: mine.filter((b) => b.status === '服务中' && !b.isEval && !b.needSummary).length, btn: '填写', go: 'managerSchedule', q: scheduleQuery('服务中') },
      { t: '评估资料待填写', desc: '我服务中的评估订单，需填写评估资料', n: mine.filter((b) => b.status === '服务中' && b.isEval).length, btn: '填写', go: 'managerSchedule', q: scheduleQuery('服务中') },
      { t: '康复小结待填写', desc: '客户已完成阶段服务次数，需填写康复小结', n: mine.filter((b) => b.status === '服务中' && b.needSummary && !b.summaryDone).length, btn: '填写', go: 'managerSchedule', q: scheduleQuery('服务中') },
    )
  }
  return list
})
const todoTotal = computed(() => todos.value.reduce((a, t) => a + t.n, 0))
const bookings = computed(() => {
  const open = sortByTime(today.value.filter((b) => b.status !== '已完成'))
  return [...open.filter(isMine), ...open.filter((b) => !isMine(b))].slice(0, technical.value ? 5 : 3)
})
const rank = [
  { n: 1, name: '林教练', lv: '高级康复师Ⅲ', store: '静安运动康复中心', v: 118, img: '/assets/coach-lin.png' },
  { n: 2, name: '赵教练', lv: '高级康复师Ⅱ', store: '静安运动康复中心', v: 106, img: '/assets/coach-zhao.png' },
  { n: 3, name: '陈教练', lv: '高级康复师Ⅱ', store: '徐汇运动康复中心', v: 94, img: '/assets/coach-chen.png' },
]
const fmt = (n) => '¥' + n.toLocaleString('en-US')

function logout() {
  logoutEmployee()
  nav.toast('已退出店长端')
  setTimeout(() => nav.replace('employeeLogin'), 500)
}
</script>

<template>
  <AppScreen title="工作台" tab="managerWorkbench" role="manager" :back="false">
    <div class="pad stack">
      <section class="card card-pad me">
        <img class="ava" :src="me.avatar" :alt="`${me.name}头像`" />
        <span class="grow"><b class="t-16">{{ me.name }}</b> <span class="tag tag-blue">{{ me.rank }}</span><span class="t-12 muted block">{{ me.kind }} · {{ me.store }}</span></span>
        <button class="t-12 muted" @click="logout">退出</button>
      </section>

      <button class="card card-pad entry" @click="nav.go('therapistPeerTask')">
        <span class="ico gray"><Icon name="user" :size="18" /></span>
        <span class="grow"><b class="t-14">互评任务</b> <span class="tag">2 人待评</span><span class="t-12 muted block">2026 年 10 月门店协作互评</span></span>
        <Icon name="right" :size="14" />
      </button>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">数据概览</h2><span class="t-12 muted num">2026-12-09</span></div>
        <div class="stats">
          <div v-for="s in stats" :key="s.l" class="stat"><b class="num">{{ s.v }}</b><span class="t-12 muted">{{ s.l }}</span></div>
        </div>
        <div v-for="g in goals" :key="g.l" class="goal">
          <span class="between t-12"><span><b class="t-13">{{ g.l }}</b> <b class="num t-orange">{{ fmt(g.v) }}</b></span><span class="muted num">目标 {{ fmt(g.goal) }}</span></span>
          <span class="bar" role="progressbar" :aria-label="`${g.l}完成度`" :aria-valuenow="Math.round((g.v / g.goal) * 100)" aria-valuemin="0" aria-valuemax="100"><i :style="{ width: `${(g.v / g.goal) * 100}%` }"></i></span>
        </div>
      </section>

      <button class="card card-pad entry" @click="nav.go('managerCoupons')">
        <span class="ico"><Icon name="ticket" :size="18" /></span>
        <span class="grow"><b class="t-14">优惠券发放</b> <span class="tag">3 张待发放</span><span class="t-12 muted block">系统生成优惠券，待选择康复师后发放</span></span>
        <Icon name="right" :size="14" />
      </button>
      <button class="card card-pad entry" @click="nav.go('managerComplaints')">
        <span class="ico blue"><Icon name="message" :size="18" /></span>
        <span class="grow"><b class="t-14">投诉反馈</b> <span class="tag tag-blue">2 项待处理</span><span class="t-12 muted block">张女士 · 服务体验 · 待受理</span></span>
        <Icon name="right" :size="14" />
      </button>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">待办事项</h2><span class="t-12 muted">{{ todoTotal }} 项待处理</span></div>
        <div v-for="t in todos" :key="t.t" class="todo">
          <span class="grow todo-main">
            <span class="todo-t"><b class="t-14">{{ t.t }}</b><span class="cnt num" :class="{ zero: !t.n }">{{ t.n }}</span></span>
            <span class="t-12 muted block todo-desc">{{ t.desc }}</span>
          </span>
          <button class="btn btn-ghost btn-sm" :disabled="!t.n" @click="nav.go(t.go, t.q)">{{ t.n ? t.btn : '已完成' }}</button>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">服务预约</h2><button class="t-12 muted" @click="nav.go('managerSchedule', { tab: '预约服务' })">查看全部 ›</button></div>
        <p v-if="technical" class="t-12 muted hint">标有「我的」的预约由你本人服务，可直接开始服务、填写纪要与核销</p>
        <div class="bk-list">
          <BookingCard v-for="b in bookings" :key="b.id" :booking="b" />
          <p v-if="!bookings.length" class="t-13 muted">今日暂无待处理的预约</p>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">服务 TOP3</h2><span class="t-12 muted">全平台 · 本月人次</span></div>
        <div v-for="r in rank" :key="r.n" class="row rk">
          <b class="no num" :class="`n${r.n}`">{{ r.n }}</b>
          <img class="rk-ava" :src="r.img" :alt="`${r.name}头像`" />
          <span class="grow"><b class="t-14">{{ r.name }}</b> <span class="t-12 muted">{{ r.lv }}</span><span class="t-12 muted block">{{ r.store }}</span></span>
          <b class="num t-orange">{{ r.v }}<small class="muted"> 人次</small></b>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.bk-list { display: flex; flex-direction: column; gap: 22px; margin-top: 14px; }
.bk-list :deep(.acts) { padding-top: 0; box-shadow: none; }
.me { display: flex; align-items: center; gap: 12px; }
.ava { width: 48px; height: 48px; object-fit: cover; object-position: center 15%; border-radius: 50%; background: var(--c-blue-soft); }
.rk-ava { flex: none; width: 40px; height: 40px; object-fit: cover; object-position: center 15%; border-radius: 50%; background: #eef3fa; }
.block { display: block; margin-top: 3px; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 14px 0 8px; }
.stat { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 0; background: #f7f9fc; border-radius: 12px; }
.stat b { font-size: 15px; }
.stat span { font-size: 11px; }
.goal { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
.bar { display: block; height: 6px; overflow: hidden; background: #eef1f5; border-radius: 3px; }
.bar i { display: block; height: 100%; background: var(--c-primary); border-radius: 3px; }
.entry { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; }
.entry > svg { color: #b0b6c0; }
.ico { display: grid; place-items: center; flex-shrink: 0; width: 38px; height: 38px; color: var(--c-primary-deep); background: #fff1e4; border-radius: 12px; }
.ico.blue { color: var(--c-blue); background: var(--c-blue-soft); }
.ico.gray { color: #6b7383; background: #f1f3f6; }
.todo { display: flex; align-items: center; gap: 12px; padding: 12px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.todo-t { display: flex; align-items: center; gap: 6px; }
.cnt { min-width: 18px; height: 18px; padding: 0 5px; font-size: 11px; line-height: 18px; text-align: center; color: #fff; background: var(--c-primary); border-radius: 9px; }
.cnt.zero { color: #8a93a3; background: #eef1f5; }
.todo .btn { flex: none; }
.todo .btn:disabled { opacity: 0.5; }
.todo-main { min-width: 0; }
.todo-desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.hint { margin-top: 6px; line-height: 1.5; }
.todo:last-child { box-shadow: none; padding-bottom: 0; }
.rk { gap: 10px; padding: 10px 0; }
.no { display: grid; place-items: center; flex: none; width: 22px; height: 22px; font-size: 12px; color: #6b7383; background: #f1f3f6; border-radius: 8px; }
.no.n1 { color: #fff; background: var(--c-primary); }
.no.n2 { color: #fff; background: var(--c-blue); }
</style>
