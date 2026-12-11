<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { DEMO_ANSWERS, GRADE_COLOR, assessStore, evaluate, picks } from '../injuryAssessment.js'

const nav = inject('nav')
const route = useRoute()
const router = useRouter()
const order = route.query.order || ''
const a = computed(() => {
  const saved = assessStore[order || 'demo']
  return saved && Object.keys(saved).length ? saved : DEMO_ANSWERS
})
const r = computed(() => evaluate(a.value))
const today = new Date()
const dateStr = computed(() => a.value.date || `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`)

const dims = computed(() => [
  ['P', '不适负荷', r.value.P], ['R', '活动度受限', r.value.R], ['M', '肌力不足', r.value.M], ['S', '结构稳定', r.value.S], ['F', '功能动作', r.value.F],
])
const K_LABELS = ['未见异常', '建议观察', '建议深评']
const N_LABELS = ['摄入良好', '建议加强', '缺口明显']
const kCap = computed(() => (r.value.kCount[2]
  ? '建议做脑科学专项评估：结合 V4 八项核心测评（舒尔特 / 记忆广度 / 反应时 / CPT / 反扫视 / 平滑追踪 / TMT / 视觉搜索），由康复师现场解读。'
  : r.value.kCount[1] ? '有建议观察项，可先做基础筛查；如需深入再约脑科学专项评估。' : '本次未见明显异常。'))
const nCap = computed(() => (r.value.nCount[2]
  ? '建议预约营养师一对一解读：体成分评估 + 个人膳食方案，逐项补齐缺口。'
  : r.value.nCount[1] ? '按建议加强项做 1–2 条日常调整即可。' : '膳食结构良好，保持即可。'))

const confirming = ref(false)
function submit() {
  confirming.value = false
  nav.toast('评估报告已提交，已同步至客户康复档案')
  setTimeout(() => router.go(-2), 500)
}
</script>

<template>
  <AppScreen title="评估报告">
    <template v-if="order" #footer>
      <button class="btn btn-line" @click="nav.back()">返回修改</button>
      <button class="btn btn-primary grow" @click="confirming = true">提交评估报告</button>
    </template>

    <div class="pad stack">
      <section class="hero">
        <span class="hero-label">评 估 结 论</span>
        <p class="hero-name">{{ a.client || '未填写姓名' }} · {{ picks(a).join(' + ') || '未选部位' }} · <span class="num">{{ dateStr }}</span></p>
        <div class="grade">
          <span class="dot" :style="{ background: GRADE_COLOR[r.gName] }"></span>
          <b>{{ r.gName }} · {{ r.gLabel }}</b>
          <span class="score t-13">总分 <b class="num">{{ r.total }}</b> / 15</span>
        </div>
        <p class="t-12 hero-sub">{{ r.gSub }}</p>
      </section>

      <div class="metrics">
        <div class="card metric" :class="{ flag: r.vas >= 6 }"><b class="num">{{ r.vas }}<small> /10</small></b><span class="t-12">最高不适</span></div>
        <div class="card metric" :class="{ flag: r.pos >= 2 }"><b class="num">{{ r.pos }}<small> 项</small></b><span class="t-12">检查阳性</span></div>
        <div class="card metric" :class="{ flag: r.nCount[2] > 0 }"><b class="num">{{ r.nCount[2] }}<small> 项</small></b><span class="t-12">营养缺口</span></div>
      </div>

      <h2 class="sec-title">五维评分<small>0–3 分 / 维</small></h2>
      <section class="card card-pad list">
        <div v-for="[c, t, v] in dims" :key="c" class="dim">
          <span class="t-13 dim-k"><b class="num">{{ c }}</b> {{ t }}</span>
          <span class="segs" role="img" :aria-label="`${t} ${v} 分`">
            <i v-for="i in 3" :key="i" :class="{ on: i <= v, hot: v >= 2 && i <= v }"></i>
          </span>
          <b class="num dim-v">{{ v }}</b>
        </div>
      </section>

      <template v-if="r.topIssues.length">
        <h2 class="sec-title">主要问题<small>按阳性与受限自动排序</small></h2>
        <ol class="card card-pad list issues">
          <li v-for="(t, i) in r.topIssues" :key="t"><span class="idx num">{{ i + 1 }}</span><span class="t-13">{{ t }}</span></li>
        </ol>
      </template>

      <template v-for="blk in [
        { t: '脑科学速查', n: '6 题', level: r.kLevel, count: r.kCount, items: r.kItems, labels: K_LABELS, cap: kCap },
        { t: '营养速查', n: '9 题', level: r.nLevel, count: r.nCount, items: r.nItems, labels: N_LABELS, cap: nCap },
      ]" :key="blk.t">
        <h2 class="sec-title">{{ blk.t }}<small>{{ blk.n }} · {{ blk.level }}</small></h2>
        <div class="metrics">
          <div v-for="(c, i) in blk.count" :key="i" class="card metric tri" :class="`g${i}`"><b class="num">{{ c }}</b><span class="t-12">{{ blk.labels[i] }}</span></div>
        </div>
        <section class="card card-pad list">
          <div v-for="it in blk.items" :key="it.area" class="row">
            <span class="row-k t-13">{{ it.area }}</span>
            <span class="row-v t-13">{{ it.ans || '未填' }}<span class="lv" :class="`g${it.g ?? 'n'}`">{{ it.g == null ? '未评' : blk.labels[it.g] }}</span></span>
          </div>
        </section>
        <p class="cap t-12">{{ blk.cap }}</p>
      </template>

      <h2 class="sec-title">运动康复方案<small>对应附件一 · 七类</small></h2>
      <section class="card card-pad list">
        <div v-for="[k, v] in r.plan" :key="k" class="row">
          <span class="row-k t-13">{{ k }}</span>
          <span class="row-v t-13">{{ v }}</span>
        </div>
      </section>

      <p v-if="r.kCount[2] > 0 || r.nCount[2] > 0 || r.nCount[1] >= 4" class="notice t-13">
        <b>可进一步评估。</b>
        <template v-if="r.kCount[2] > 0">脑科学速查 {{ r.kCount[2] }} 项建议深评，可预约脑科学专项评估（V4 八项核心测评）；</template>
        <template v-if="r.nCount[2] > 0">营养速查 {{ r.nCount[2] }} 项缺口明显，可预约营养师一对一解读（体成分 + 膳食方案）。</template>
        <template v-else-if="r.nCount[1] >= 4">营养速查有 {{ r.nCount[1] }} 项建议加强，可做一次膳食回顾。</template>
      </p>

      <h2 class="sec-title">跟进安排</h2>
      <section class="card card-pad list">
        <div class="row"><span class="row-k t-13">周期</span><span class="row-v t-13">{{ r.weeks }}</span></div>
        <div class="row"><span class="row-k t-13">频次</span><span class="row-v t-13">{{ r.freq }}，每天居家 10 分钟</span></div>
        <div class="row"><span class="row-k t-13">复评</span><span class="row-v t-13">{{ r.recheck }}后 · {{ r.nextStr }} · 只看 C、I、J 组</span></div>
        <div class="row"><span class="row-k t-13">三师</span><span class="row-v t-13">运动康复师（主责）：本次方案；{{ r.kCount[2] > 0 ? '建议脑科学专项评估' : '脑科学：暂不需要' }}；{{ r.nCount[2] > 0 ? '建议营养师一对一解读' : '营养：暂不需要' }}</span></div>
      </section>

      <p v-if="r.rf.length" class="notice red t-13"><b>先排查，再训练。</b>{{ r.rf.join('；') }}。这类信号优先查结构性问题，负荷动作暂不做。</p>

      <p class="sign t-12">本结果为了凡乐享运动康复服务参考，不替代任何医学结论<br />命中红旗项请先做联合检查，再进入训练</p>
    </div>

    <template #overlay>
      <ConfirmDialog
        :open="confirming"
        title="确认提交评估报告？"
        message="提交后将同步至客户康复档案，不可修改。"
        confirm-text="确认提交"
        @cancel="confirming = false"
        @confirm="submit"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 8px; padding: 18px; color: #fff; background: linear-gradient(150deg, #2a74c8 0%, var(--c-blue) 45%, var(--c-blue-deep) 100%); border-radius: 20px; box-shadow: 0 16px 34px -16px rgba(15, 63, 122, 0.7); }
.hero-label { font-size: 11px; letter-spacing: 2px; opacity: 0.7; }
.hero-name { margin: 0; font-size: 14px; font-weight: 600; }
.grade { display: flex; align-items: center; gap: 10px; margin-top: 4px; }
.grade > b { font-size: 24px; font-weight: 800; }
.dot { width: 14px; height: 14px; border: 2px solid rgba(255, 255, 255, 0.7); border-radius: 50%; }
.score { margin-left: auto; opacity: 0.9; }
.score b { font-size: 16px; }
.hero-sub { margin: 0; opacity: 0.85; }
.metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.metric { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 12px 6px; }
.metric b { font-size: 22px; color: var(--c-blue-deep); }
.metric small { font-size: 11px; font-weight: 400; color: #8a93a3; }
.metric span { color: #8a93a3; }
.metric.flag b { color: var(--c-primary-deep); }
.tri.g0 b { color: #2e8a5b; }
.tri.g1 b { color: #b4791f; }
.tri.g2 b { color: #c2453c; }
.sec-title small { margin-left: 8px; font-size: 12px; font-weight: 400; color: #8a93a3; }
.list { display: flex; flex-direction: column; margin: 0; }
.list > * + * { box-shadow: inset 0 1px 0 var(--c-line); }
.dim { display: flex; align-items: center; gap: 12px; padding: 10px 0; }
.dim-k { width: 96px; flex: none; color: #4a5263; }
.dim-k b { color: var(--c-blue); }
.segs { display: flex; flex: 1; gap: 4px; }
.segs i { flex: 1; height: 6px; background: #eef1f5; border-radius: 3px; }
.segs i.on { background: var(--c-blue); }
.segs i.hot { background: var(--c-primary); }
.dim-v { width: 14px; text-align: right; font-size: 15px; }
.issues { padding-left: 16px; list-style: none; }
.issues li { display: flex; align-items: center; gap: 10px; padding: 10px 0; }
.idx { display: grid; place-items: center; flex: none; width: 22px; height: 22px; font-size: 12px; font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 7px; }
.row { display: flex; gap: 12px; padding: 11px 0; }
.row-k { flex: none; width: 64px; font-weight: 600; color: var(--c-ink); }
.row-v { flex: 1; min-width: 0; line-height: 1.6; color: #4a5263; }
.lv { display: inline-block; margin-left: 6px; padding: 0 6px; font-size: 11px; line-height: 18px; vertical-align: 1px; border-radius: 5px; }
.lv.g0 { color: #2e8a5b; background: #e7f4ec; }
.lv.g1 { color: #b4791f; background: #fbf1df; }
.lv.g2 { color: #c2453c; background: #fbe7e5; }
.lv.gn { color: #8a93a3; background: #f0f1f3; }
.cap { margin: -4px 4px 0; line-height: 1.6; color: #6b7383; }
.notice { margin: 0; padding: 12px 14px; line-height: 1.6; color: #6b4a1f; background: #fff4e5; border-radius: 14px; }
.notice.red { color: #8f2f28; background: #fdeceb; }
.sign { margin: 4px 0 8px; line-height: 1.7; text-align: center; color: #a0a7b3; }
</style>
