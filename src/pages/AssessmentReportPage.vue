<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { coaches } from '../data.js'

const nav = inject('nav')
const score = 82
const dims = [
  { t: '专注力', v: 76, lv: '良好', tip: '持续注意时长低于同龄均值 12%' },
  { t: '协调性', v: 88, lv: '优秀', tip: '双侧协调与节奏感表现突出' },
  { t: '反应力', v: 81, lv: '良好', tip: '选择反应略慢，简单反应正常' },
  { t: '平衡能力', v: 84, lv: '良好', tip: '闭眼单脚站立 18 秒' },
]
const plan = [
  { t: '舒尔特方格训练', d: '每日 10 分钟 · 提升视觉专注' },
  { t: '敏捷梯 + 反应灯', d: '每周 3 次 · 每次 20 分钟' },
  { t: '单脚平衡进阶', d: '每周 3 次 · 配合核心激活' },
]
const C = 2 * Math.PI * 52
</script>

<template>
  <AppScreen title="评估报告">
    <div class="pad stack">
      <section class="hero card">
        <div class="hero-top">
          <div>
            <span class="tag tag-pill hero-tag">青少年运动脑科学评估</span>
            <h1>王小乐 · 10 岁</h1>
            <p class="t-12 num">评估日期 2026-12-10 · 报告编号 R20261210</p>
          </div>
        </div>
        <div class="ring-wrap">
          <svg viewBox="0 0 120 120" class="ring" role="img" :aria-label="`综合评分 ${score} 分`">
            <circle cx="60" cy="60" r="52" class="ring-bg" />
            <circle cx="60" cy="60" r="52" class="ring-fg" :stroke-dasharray="`${(C * score) / 100} ${C}`" />
          </svg>
          <div class="ring-num">
            <b class="num">{{ score }}</b>
            <span class="t-12">综合评分</span>
          </div>
          <div class="ring-side">
            <span class="lv">良好</span>
            <p class="t-12">超过 <b class="num">73%</b> 同龄儿童</p>
          </div>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">维度分析</h2>
        <div v-for="d in dims" :key="d.t" class="dim">
          <div class="between t-13">
            <b>{{ d.t }}</b>
            <span><span class="tag" :class="d.v >= 85 ? '' : 'tag-blue'">{{ d.lv }}</span> <b class="num dim-v">{{ d.v }}</b></span>
          </div>
          <div class="dim-bar"><i :style="{ width: `${d.v}%` }" :class="{ top: d.v >= 85 }"></i></div>
          <p class="t-12 muted">{{ d.tip }}</p>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">训练建议</h2>
        <ol class="plan">
          <li v-for="(p, i) in plan" :key="p.t">
            <span class="pn num">{{ i + 1 }}</span>
            <span class="grow"><b class="t-14">{{ p.t }}</b><span class="t-12 muted" style="display: block">{{ p.d }}</span></span>
          </li>
        </ol>
      </section>

      <section class="card card-pad doc">
        <span class="avatar-round"><img :src="coaches[1].img" :alt="coaches[1].name" /></span>
        <div class="grow">
          <b class="t-14">{{ coaches[1].name }} 点评</b>
          <p class="t-13">小乐协调性很好，专注力是主要提升点。建议 8 周为一个周期，4 周后复评。</p>
        </div>
      </section>
    </div>

    <template #footer>
      <button class="btn btn-line" @click="nav.toast('报告 PDF 已生成')"><Icon name="file" :size="16" />下载报告</button>
      <button class="btn btn-primary grow" @click="nav.go('booking')">预约训练课程</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.hero { overflow: hidden; color: #fff; background: linear-gradient(150deg, #2a74c8 0%, var(--c-blue) 45%, var(--c-blue-deep) 100%); box-shadow: 0 16px 34px -16px rgba(15, 63, 122, 0.7); }
.hero-top { padding: 18px 18px 0; }
.hero-tag { color: #fff; background: rgba(255, 255, 255, 0.18); }
.hero h1 { margin: 10px 0 4px; font-size: 20px; font-weight: 800; }
.hero p { margin: 0; opacity: 0.75; }
.ring-wrap { position: relative; display: flex; align-items: center; gap: 18px; padding: 16px 18px 20px; }
.ring { width: 120px; height: 120px; transform: rotate(-90deg); }
.ring circle { fill: none; stroke-width: 10; }
.ring-bg { stroke: rgba(255, 255, 255, 0.16); }
.ring-fg { stroke: var(--c-primary); stroke-linecap: round; }
.ring-num { position: absolute; left: 18px; top: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; width: 120px; height: 120px; }
.ring-num b { font-size: 38px; line-height: 1; }
.ring-num span { opacity: 0.8; }
.ring-side { display: flex; flex-direction: column; gap: 6px; }
.lv { align-self: flex-start; padding: 2px 12px; font-size: 18px; font-weight: 800; background: rgba(255, 255, 255, 0.16); border-radius: 10px; }
.ring-side p { margin: 0; opacity: 0.9; }
.ring-side b { font-size: 16px; color: #ffc48a; }
.dim { display: flex; flex-direction: column; gap: 6px; }
.dim + .dim { padding-top: 12px; box-shadow: inset 0 1px 0 var(--c-line); }
.dim p { margin: 0; }
.dim-v { margin-left: 4px; font-size: 16px; color: var(--c-blue-deep); }
.dim-bar { height: 8px; overflow: hidden; background: #eef1f5; border-radius: 4px; }
.dim-bar i { display: block; height: 100%; background: linear-gradient(90deg, #4a8fdc, var(--c-blue)); border-radius: 4px; }
.dim-bar i.top { background: linear-gradient(90deg, #ffa043, var(--c-primary-deep)); }
.plan { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.plan li { display: flex; align-items: center; gap: 12px; padding: 12px; background: #f6f8fb; border-radius: 14px; }
.pn { display: grid; place-items: center; flex: none; width: 28px; height: 28px; font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 9px; }
.doc { display: flex; gap: 12px; background: linear-gradient(110deg, #fff4ea, #fff 70%); }
.doc .avatar-round { width: 44px; height: 44px; }
.doc p { margin: 4px 0 0; line-height: 1.6; color: #3a4456; }
</style>
