<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const people = ref([
  { name: '赵教练', role: '高级康复师', done: false },
  { name: '陈教练', role: '运动康复师', done: false },
  { name: '前台小周', role: '门店前台', done: true },
])
const current = ref(null)
const score = ref(0)

function open(p) {
  if (p.done) return nav.toast('已完成评价')
  current.value = p
  score.value = 0
}
function submit() {
  if (!score.value) return nav.toast('请选择协作评分')
  current.value.done = true
  nav.toast(`已提交对${current.value.name}的评价`)
  current.value = null
}
</script>

<template>
  <AppScreen title="门店协作互评">
    <template #overlay>
      <div v-if="current" class="mask" @click.self="current = null">
        <div class="sheet" role="dialog" :aria-label="`评价${current.name}`">
          <b class="t-16">评价 {{ current.name }}</b>
          <span class="t-12 muted">请从协作配合、专业支持、沟通效率综合评分</span>
          <div class="stars" role="radiogroup" aria-label="协作评分">
            <button v-for="n in 5" :key="n" role="radio" :aria-checked="score === n" class="st num" :class="{ on: n <= score }" @click="score = n">{{ n }}</button>
          </div>
          <button class="btn btn-primary btn-block" @click="submit">提交评价</button>
        </div>
      </div>
    </template>
    <div class="pad stack">
      <section class="card card-pad">
        <b class="t-16">2026 年 10 月门店协作互评</b>
        <span class="t-12 muted block">评价周期 11月01日-11月10日 · 评价对象 {{ people.length }} 人</span>
      </section>
      <button v-for="p in people" :key="p.name" class="card card-pad between per" @click="open(p)">
        <span><b class="t-14">{{ p.name }}</b> <span class="t-12 muted">{{ p.role }}</span></span>
        <span class="tag" :class="{ 'tag-gray': p.done }">{{ p.done ? '已评价' : '待评价' }}</span>
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.block { display: block; margin-top: 4px; }
.per { width: 100%; text-align: left; }
.mask { position: absolute; inset: 0; z-index: 40; display: flex; align-items: flex-end; background: rgba(15, 25, 40, 0.45); }
.sheet { display: flex; flex-direction: column; gap: 12px; width: 100%; padding: 20px 16px 34px; background: #fff; border-radius: 22px 22px 0 0; }
.stars { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.st { height: 40px; font-size: 15px; color: #6b7383; background: #f5f7fa; border-radius: 10px; }
.st.on { font-weight: 700; color: #fff; background: var(--c-primary); }
</style>
