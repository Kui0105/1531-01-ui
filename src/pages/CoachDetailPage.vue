<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { coaches, services } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const c = computed(() => coaches.find((x) => x.id === Number(route.query.id)) || coaches[0])
const followed = ref(false)

const profiles = {
  1: {
    intro: '擅长运动损伤、膝踝康复及术后功能恢复。',
    store: '静安运动康复中心',
    certs: ['国家注册康复治疗师', 'NSCA-CSCS 体能训练专家', 'FMS 功能性动作筛查认证'],
    case: { title: '跑步后膝关节不适的功能训练', tag: '运动损伤 · 膝关节康复', text: '结合步态与下肢力量评估，安排关节活动、稳定性和渐进力量训练；根据每次到店反馈调整训练计划。' },
    services: [4, 2],
  },
  2: {
    intro: '擅长颈肩腰痛、体态评估及日常功能训练。',
    store: '静安运动康复中心',
    certs: ['康复治疗师（中级）', '筋膜手法治疗认证', '姿势评估与矫正认证'],
    case: { title: '久坐后颈肩紧张的日常改善', tag: '颈肩放松 · 体态训练', text: '结合日常工作习惯进行活动度评估，指导颈肩放松和姿势练习，并提供适合办公间隙的家庭训练建议。' },
    services: [5, 6],
  },
  3: {
    intro: '擅长运动表现提升、运动损伤预防及术后训练。',
    store: '徐汇运动康复中心',
    certs: ['运动康复师', 'NASM-PES 运动表现专家', '青少年体能训练认证'],
    case: { title: '重返运动前的功能恢复训练', tag: '术后训练 · 运动表现', text: '在遵循术后康复安排的基础上，逐步进行平衡、力量与协调训练，结合阶段评估调整运动负荷。' },
    services: [1, 2],
  },
}
const p = computed(() => profiles[c.value.id] || profiles[1])
const offered = computed(() => p.value.services.map((id) => services.find((s) => s.id === id)).filter(Boolean))
const reviews = computed(() => [
  { name: '林间微光', img: '/assets/coach-chen.png', date: '2026-11-01', score: '5.0', service: offered.value[0]?.name, text: '评估讲解很清楚，训练过程中会及时询问感受，也教了可以在家做的动作。' },
  { name: '向阳而行', img: '/assets/coach-lin.png', date: '2026-10-28', score: '4.8', service: offered.value[1]?.name, text: '会根据当天状态调整训练强度，动作指导细致，到店安排也很顺畅。' },
])
</script>

<template>
  <AppScreen :title="c.name" immersive>
    <div class="top">
      <img :src="c.img" :alt="`${c.name}，${c.title}`" class="photo" />
      <div class="top-veil" aria-hidden="true"></div>
    </div>

    <div class="body pad stack">
      <section class="card card-pad prof">
        <div class="between">
          <div>
            <h1>{{ c.name }} <span class="tag tag-pill">{{ c.title }}</span></h1>
            <p class="t-13 muted">从业 {{ c.years }} 年 · {{ p.store }}</p>
          </div>
          <button class="btn btn-sm" :class="followed ? 'btn-line' : 'btn-ghost'" :aria-pressed="followed" @click="followed = !followed">{{ followed ? '已关注' : '+ 关注' }}</button>
        </div>
        <div class="stats">
          <div><b class="num">{{ c.rating }}</b><span>综合评分</span></div>
          <div><b class="num">{{ c.served }}</b><span>服务人次</span></div>
          <div><b class="num">{{ c.reviews }}</b><span>用户评价</span></div>
        </div>
        <p class="intro t-13">{{ p.intro }}</p>
        <div class="row wrap">
          <span v-for="k in c.skills" :key="k" class="tag tag-blue tag-pill">{{ k }}</span>
        </div>
        <ul class="certs">
          <li v-for="t in p.certs" :key="t"><Icon name="award" :size="16" />{{ t }}</li>
        </ul>
      </section>

      <section class="sec">
        <h2 class="sec-title">服务案例</h2>
        <article class="card card-pad case">
          <h3>{{ p.case.title }}</h3>
          <span class="tag">{{ p.case.tag }}</span>
          <p class="t-13">{{ p.case.text }}</p>
        </article>
      </section>

      <section class="sec">
        <div class="sec-head">
          <h2 class="sec-title">客户评价</h2>
          <span class="t-12 muted">好评率 98%</span>
        </div>
        <article v-for="r in reviews" :key="r.name" class="card card-pad rev">
          <div class="row rev-head">
            <img class="rev-ava" :src="r.img" :alt="`${r.name}头像`" />
            <span class="grow">
              <b class="t-14">{{ r.name }}</b>
              <span class="t-12 muted row meta"><span class="score num"><Icon name="star" :size="12" />{{ r.score }}</span><time class="num" :datetime="r.date">{{ r.date }}</time></span>
            </span>
          </div>
          <p class="t-12 svc">服务：{{ r.service }}</p>
          <p class="t-13">{{ r.text }}</p>
        </article>
      </section>

      <section class="sec">
        <h2 class="sec-title">可预约服务</h2>
        <ServiceCard v-for="s in offered" :key="s.id" :s="s" />
      </section>
    </div>

    <template #footer>
      <button class="btn btn-line" @click="nav.go('messages')"><Icon name="message" :size="18" />咨询</button>
      <button class="btn btn-primary grow" @click="nav.go('booking')">预约 {{ c.name }}</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.top { position: relative; height: 340px; overflow: hidden; background: linear-gradient(160deg, #dfeaf8, #f5f8fd); }
.photo { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; }
.top-veil { position: absolute; inset: auto 0 0; height: 120px; background: linear-gradient(0deg, #f5f8fc, rgba(245, 248, 252, 0)); }
.body { position: relative; margin-top: -60px; }
.prof { display: flex; flex-direction: column; gap: 14px; }
.prof h1 { display: flex; align-items: center; gap: 8px; margin: 0 0 4px; font-size: 22px; font-weight: 800; }
.prof p { margin: 0; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); padding: 12px 0 2px; box-shadow: inset 0 1px 0 var(--c-line); }
.stats div { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 12px; color: #8a93a3; }
.stats div + div { box-shadow: inset 1px 0 0 var(--c-line); }
.stats b { font-size: 20px; font-weight: 700; color: var(--c-blue-deep); }
.intro { line-height: 1.6; color: #3a4456; }
.wrap { flex-wrap: wrap; }
.certs { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
.certs li { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #4a5262; }
.certs svg { color: var(--c-primary-deep); }
.case { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.case h3 { margin: 0; font-size: 15px; font-weight: 700; }
.case p { margin: 0; line-height: 1.6; color: #4a5262; }
.rev { display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px; }
.rev p { margin: 0; line-height: 1.6; color: #3a4456; }
.rev-head { gap: 10px; }
.rev-ava { flex: none; width: 36px; height: 36px; object-fit: cover; object-position: center 15%; border-radius: 50%; }
.meta { gap: 10px; margin-top: 2px; }
.score { display: inline-flex; align-items: center; gap: 2px; color: var(--c-primary-deep); }
.svc { color: #6b7383 !important; }
</style>
