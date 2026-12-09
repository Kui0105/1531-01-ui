<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const stats = [
  { v: '11', l: '今日预约' },
  { v: '0', l: '今日完成' },
  { v: '100/120', l: '服务人次/目标' },
  { v: 'A', l: '上月绩效' },
]
const todos = ref([
  { t: '康复纪要待填写', n: 2 },
  { t: '康复小结待填写', n: 1 },
  { t: '评估资料待填写', n: 1 },
])
const bookings = ref([
  { id: 'SO2026102501', name: '张女士', svc: '膝关节运动康复 · 50 分钟', time: '10:00', action: '开始服务', done: false },
  { id: 'SO2026110202', name: '李先生', svc: '运动损伤评估 · 60 分钟', time: '14:00', action: '开始评估', done: false },
  { id: 'SO2026110203', name: '李先生', svc: '运动损伤评估 · 60 分钟', time: '15:30', action: '开始评估', done: false },
])
const rank = [
  { n: 1, name: '林教练', lv: '首席康复师', store: '静安运动康复中心', v: 118 },
  { n: 2, name: '赵教练', lv: '高级康复师', store: '静安运动康复中心', v: 106 },
  { n: 3, name: '陈教练', lv: '高级康复师', store: '徐汇运动康复中心', v: 94 },
]

function fill(t) {
  if (t.n > 0) t.n--
  nav.toast(`已打开${t.t.replace('待填写', '')}表单`)
}
function start(b) {
  nav.toast(`${b.name} · ${b.action}`)
}
function verify(b) {
  b.done = true
  nav.toast(`订单 ${b.id} 已核销`)
}
function logout() {
  nav.toast('已退出员工端')
  setTimeout(() => nav.replace('role'), 500)
}
</script>

<template>
  <AppScreen title="工作台" tab="employee" role="employee" :back="false">
    <div class="pad stack">
      <section class="card card-pad me">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <span class="grow"><b class="t-16">林教练</b> <span class="tag tag-blue">高级康复师Ⅲ</span><span class="t-12 muted block">康复师 · 静安运动康复中心</span></span>
        <button class="t-12 muted" @click="logout">退出</button>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">数据概览</h2><span class="t-12 muted num">2026-12-09</span></div>
        <div class="stats">
          <div v-for="s in stats" :key="s.l" class="stat"><b class="num">{{ s.v }}</b><span class="t-12 muted">{{ s.l }}</span></div>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">待办事项</h2><span class="t-12 muted">{{ todos.reduce((a, t) => a + t.n, 0) }} 项</span></div>
        <div v-for="t in todos" :key="t.t" class="between todo">
          <span><b class="t-14">{{ t.t }}</b><span class="t-12 muted block">{{ t.n }} 项待处理</span></span>
          <button class="btn btn-ghost btn-sm" :disabled="!t.n" @click="fill(t)">{{ t.n ? '填写' : '已完成' }}</button>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">服务预约</h2><button class="t-12 muted" @click="nav.go('therapistSchedule')">查看全部 ›</button></div>
        <article v-for="b in bookings" :key="b.id" class="bk">
          <span class="between"><b class="t-14">{{ b.name }}</b><span class="tag" :class="{ 'tag-gray': b.done }">{{ b.done ? '已核销' : '待服务' }}</span></span>
          <span class="t-13">{{ b.svc }}</span>
          <span class="t-12 muted num">2026-12-09 {{ b.time }} · {{ b.id }}</span>
          <span class="row acts">
            <button class="btn btn-line btn-sm" @click="nav.go('therapistCustomers')">查看档案</button>
            <button class="btn btn-ghost btn-sm" :disabled="b.done" @click="start(b)">{{ b.action }}</button>
            <button class="btn btn-primary btn-sm" :disabled="b.done" @click="verify(b)">核销订单</button>
          </span>
        </article>
      </section>

      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">服务排行 TOP3</h2><span class="t-12 muted">全平台 · 本月人次</span></div>
        <div v-for="r in rank" :key="r.n" class="row rk">
          <b class="no num" :class="`n${r.n}`">{{ r.n }}</b>
          <span class="grow"><b class="t-14">{{ r.name }}</b> <span class="t-12 muted">{{ r.lv }}</span><span class="t-12 muted block">{{ r.store }}</span></span>
          <b class="num t-orange">{{ r.v }}<small class="muted"> 人次</small></b>
        </div>
      </section>

      <button class="card card-pad peer" @click="nav.go('therapistPeerTask')">
        <span class="grow"><b class="t-14">互评任务</b><span class="t-12 muted block">2026 年 10 月门店协作互评 · 评价对象 3 人</span></span>
        <Icon name="right" :size="14" />
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.me { display: flex; align-items: center; gap: 12px; }
.ava { width: 48px; height: 48px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.block { display: block; margin-top: 3px; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 12px; }
.stat { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 0; background: #f7f9fc; border-radius: 12px; }
.stat b { font-size: 17px; }
.stat span { font-size: 11px; }
.todo { padding: 10px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.todo:last-child { box-shadow: none; padding-bottom: 0; }
.bk { display: flex; flex-direction: column; gap: 4px; padding: 12px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.bk:last-child { box-shadow: none; padding-bottom: 0; }
.acts { justify-content: flex-end; margin-top: 6px; }
.rk { padding: 10px 0; }
.no { display: grid; place-items: center; width: 26px; height: 26px; font-size: 13px; color: #6b7383; background: #f1f3f6; border-radius: 8px; }
.no.n1 { color: #fff; background: var(--c-primary); }
.no.n2 { color: #fff; background: var(--c-blue); }
.peer { display: flex; align-items: center; width: 100%; text-align: left; }
.peer svg { color: #b0b6c0; }
button:disabled { opacity: 0.5; }
</style>
