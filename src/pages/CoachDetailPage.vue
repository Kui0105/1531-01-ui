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

const certs = ['国家注册康复治疗师', 'NSCA-CSCS 体能训练专家', 'FMS 功能性动作筛查认证']
const reviews = [
  { user: '王**妈妈', date: '12-03', text: '孩子做完脑科学评估后，教练讲得很细，训练建议也很实用，孩子很愿意配合。', tags: ['专业', '耐心'] },
  { user: '跑者 Leo', date: '11-28', text: '膝盖痛困扰半年，评估后找到是髋部力量不足，练了三周明显好转。', tags: ['效果明显'] },
]
</script>

<template>
  <AppScreen :title="c.name" immersive>
    <div class="top">
      <img :src="c.img" :alt="`${c.name}照片`" class="photo" />
      <div class="top-veil" aria-hidden="true"></div>
    </div>

    <div class="body pad stack">
      <section class="card card-pad prof">
        <div class="between">
          <div>
            <h1>{{ c.name }} <span class="tag tag-pill">{{ c.title }}</span></h1>
            <p class="t-13 muted">从业 {{ c.years }} 年 · 静安运动康复中心</p>
          </div>
          <button class="btn btn-sm" :class="followed ? 'btn-line' : 'btn-ghost'" @click="followed = !followed">{{ followed ? '已关注' : '+ 关注' }}</button>
        </div>
        <div class="stats">
          <div><b class="num">{{ c.rating }}</b><span>综合评分</span></div>
          <div><b class="num">{{ c.served }}</b><span>服务人次</span></div>
          <div><b class="num">{{ c.reviews }}</b><span>用户评价</span></div>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">擅长领域</h2>
        <div class="row" style="flex-wrap: wrap">
          <span v-for="k in c.skills" :key="k" class="tag tag-blue tag-pill">{{ k }}</span>
        </div>
        <ul class="certs">
          <li v-for="t in certs" :key="t"><Icon name="award" :size="16" />{{ t }}</li>
        </ul>
      </section>

      <section class="sec">
        <h2 class="sec-title">提供服务</h2>
        <ServiceCard v-for="s in services.slice(0, 2)" :key="s.id" :s="s" />
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title">用户评价</h2>
          <button class="sec-more">好评率 98%<Icon name="right" :size="12" /></button>
        </div>
        <article v-for="r in reviews" :key="r.user" class="rev">
          <div class="between">
            <b class="t-13">{{ r.user }}</b>
            <span class="t-12 muted num">{{ r.date }}</span>
          </div>
          <span class="stars"><Icon v-for="n in 5" :key="n" name="star" :size="12" /></span>
          <p class="t-13">{{ r.text }}</p>
          <div class="row"><span v-for="t in r.tags" :key="t" class="tag tag-gray">{{ t }}</span></div>
        </article>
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
.prof { display: flex; flex-direction: column; gap: 16px; }
.prof h1 { display: flex; align-items: center; gap: 8px; margin: 0 0 4px; font-size: 22px; font-weight: 800; }
.prof p { margin: 0; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); padding: 12px 0 2px; box-shadow: inset 0 1px 0 var(--c-line); }
.stats div { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 12px; color: #8a93a3; }
.stats div + div { box-shadow: inset 1px 0 0 var(--c-line); }
.stats b { font-size: 20px; font-weight: 700; color: var(--c-blue-deep); }
.certs { display: flex; flex-direction: column; gap: 8px; margin: 4px 0 0; padding: 0; list-style: none; }
.certs li { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #4a5262; }
.certs svg { color: var(--c-primary-deep); }
.rev { display: flex; flex-direction: column; gap: 6px; padding-top: 12px; box-shadow: inset 0 1px 0 var(--c-line); }
.rev p { margin: 0; line-height: 1.6; color: #3a4456; }
</style>
