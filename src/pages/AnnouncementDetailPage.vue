<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { notices } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const n = computed(() => notices.find((x) => x.id === Number(route.query.id)) || notices[0])
const points = [
  { t: '专注力', d: '视觉追踪、持续注意力与抗干扰能力测评' },
  { t: '协调性', d: '双侧协调、节奏感与动作序列控制' },
  { t: '反应力', d: '声光反应时、选择反应与决策速度' },
]
</script>

<template>
  <AppScreen title="公告详情" bg="white">
    <article class="pad art">
      <header class="stack" style="gap: 8px">
        <span class="row">
          <span class="tag">{{ n.tag }}</span>
          <span class="t-12 muted num">{{ n.date }} · 了凡乐享官方</span>
        </span>
        <h1>{{ n.title }}</h1>
      </header>

      <img v-if="n.cover" :src="n.cover" alt="" class="art-img" />

      <p>{{ n.sum }}</p>
      <p>本次专场由平台资深康复师团队联合运动脑科学实验室共同开展，评估全程约 90 分钟，结束后 3 个工作日内出具电子评估报告，并由康复师一对一解读。</p>

      <h2>评估维度</h2>
      <ul class="points">
        <li v-for="(p, i) in points" :key="p.t">
          <span class="pt-n num">{{ i + 1 }}</span>
          <span><b>{{ p.t }}</b><br /><span class="muted">{{ p.d }}</span></span>
        </li>
      </ul>

      <h2>活动时间</h2>
      <p class="hl"><Icon name="calendar" :size="16" />2026 年 12 月 10 日 - 2027 年 1 月 31 日</p>
      <p class="muted t-13">* 名额有限，约满即止。评估需监护人陪同，请提前 15 分钟到店签到。</p>
    </article>

    <template #footer>
      <button class="btn btn-line" @click="nav.toast('已复制分享链接')"><Icon name="share" :size="16" />分享</button>
      <button class="btn btn-primary grow" @click="nav.go('serviceDetail', { id: 1 })">立即预约评估</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.art { display: flex; flex-direction: column; gap: 14px; padding-top: 12px; font-size: 15px; line-height: 1.75; color: #3a4456; }
.art h1 { margin: 0; font-size: 21px; font-weight: 800; line-height: 1.45; color: var(--c-ink); }
.art h2 { display: flex; align-items: center; gap: 8px; margin: 8px 0 0; font-size: 16px; font-weight: 800; color: var(--c-ink); }
.art h2::before { content: ''; width: 4px; height: 14px; border-radius: 2px; background: linear-gradient(180deg, #ffa043, var(--c-primary-deep)); }
.art p { margin: 0; }
.art-img { width: 100%; height: 190px; object-fit: cover; border-radius: 18px; }
.points { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.points li { display: flex; gap: 12px; padding: 12px 14px; font-size: 14px; line-height: 1.6; background: #f6f8fb; border-radius: 14px; }
.points b { color: var(--c-blue-deep); }
.pt-n { display: grid; place-items: center; flex: none; width: 24px; height: 24px; margin-top: 2px; font-size: 13px; font-weight: 700; color: #fff; background: var(--c-blue); border-radius: 50%; }
.hl { display: flex; align-items: center; gap: 6px; padding: 10px 14px; font-weight: 600; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 12px; }
</style>
