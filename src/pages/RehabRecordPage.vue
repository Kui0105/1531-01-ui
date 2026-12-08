<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const members = ['王小乐', '王妈妈']
const who = ref('王小乐')
const trend = [64, 70, 73, 78, 82]
const timeline = [
  { date: '12-10', title: '运动脑科学评估', desc: '综合 82 分 · 专注力待提升', type: 'report', icon: 'brain' },
  { date: '12-05', title: '膝关节运动康复 第 4 次', desc: '屈膝角度 128° → 135°', type: 'session', icon: 'activity' },
  { date: '11-27', title: '青少年营养评估', desc: '体脂率 18.2% · 蛋白摄入偏低', type: 'report', icon: 'apple' },
  { date: '11-20', title: '膝关节运动康复 第 3 次', desc: '疼痛评分 4 → 2', type: 'session', icon: 'activity' },
]
const max = 100
</script>

<template>
  <AppScreen title="康复档案">
    <div class="pad stack">
      <div class="chips">
        <button v-for="m in members" :key="m" class="chip" :class="{ on: who === m }" @click="who = m">{{ m }}</button>
        <button class="chip add" @click="nav.toast('添加家庭成员')"><Icon name="plus" :size="14" />添加成员</button>
      </div>

      <section class="card card-pad prof">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <div class="grow">
          <b class="t-16">{{ who }}</b>
          <p class="t-12 muted">10 岁 · 男 · 142cm · 35kg</p>
        </div>
        <button class="t-12 t-blue row" style="gap: 2px" @click="nav.go('assessmentForm')"><Icon name="edit" :size="14" />编辑</button>
      </section>

      <section class="stats">
        <div class="card"><b class="num">12</b><span>累计服务</span></div>
        <div class="card"><b class="num">3</b><span>评估报告</span></div>
        <div class="card"><b class="num">46</b><span>训练天数</span></div>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title">综合评分趋势</h2>
          <span class="tag tag-pill">较首次 +18</span>
        </div>
        <div class="chart" role="img" :aria-label="`近 5 次评分 ${trend.join('、')}`">
          <div v-for="(v, i) in trend" :key="i" class="col">
            <span class="num t-12" :class="{ last: i === trend.length - 1 }">{{ v }}</span>
            <i :style="{ height: `${(v / max) * 100}%` }" :class="{ last: i === trend.length - 1 }"></i>
            <span class="t-12 muted num">{{ ['8月', '9月', '10月', '11月', '12月'][i] }}</span>
          </div>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">康复记录</h2>
        <ol class="tl">
          <li v-for="t in timeline" :key="t.date + t.title">
            <span class="tl-dot" :class="t.type"><Icon :name="t.icon" :size="14" /></span>
            <button class="tl-body" @click="t.type === 'report' ? nav.go('assessmentReport') : nav.go('bookingDetail')">
              <span class="between">
                <b class="t-14">{{ t.title }}</b>
                <span class="t-12 muted num">{{ t.date }}</span>
              </span>
              <span class="t-12 muted">{{ t.desc }}</span>
            </button>
          </li>
        </ol>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.t-16 { font-size: 17px; }
.chip.add { display: flex; align-items: center; gap: 2px; color: var(--c-blue); box-shadow: inset 0 0 0 1px rgba(24, 94, 175, 0.3); background: transparent; }
.prof { display: flex; align-items: center; gap: 12px; }
.prof p { margin: 4px 0 0; }
.ava { width: 56px; height: 56px; background: var(--c-primary-soft); }
.ava img { object-fit: contain; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.stats .card { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 14px 0; font-size: 12px; color: #8a93a3; }
.stats b { font-size: 22px; color: var(--c-blue-deep); }
.chart { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; height: 150px; padding: 0 4px; }
.col { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; flex: 1; height: 100%; }
.col i { width: 100%; max-width: 30px; background: linear-gradient(180deg, #8fb6e6, #d9e6f6); border-radius: 8px 8px 4px 4px; }
.col i.last { background: linear-gradient(180deg, #ffa043, var(--c-primary-deep)); }
.col span.last { font-weight: 700; color: var(--c-primary-deep); }
.tl { position: relative; display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 0; list-style: none; }
.tl::before { content: ''; position: absolute; left: 13px; top: 14px; bottom: 14px; border-left: 1.5px dashed #d6dde7; }
.tl li { position: relative; display: flex; gap: 12px; }
.tl-dot { position: relative; display: grid; place-items: center; flex: none; width: 28px; height: 28px; margin-top: 8px; color: #fff; background: var(--c-blue); border: 3px solid #fff; border-radius: 50%; box-sizing: content-box; margin-left: -3px; }
.tl-dot.report { background: var(--c-primary); }
.tl-body { display: flex; flex-direction: column; gap: 4px; flex: 1; padding: 10px 12px; text-align: left; background: #f6f8fb; border-radius: 14px; }
</style>
