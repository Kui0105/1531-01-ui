<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { logisticsOf, orders } from '../orders.js'

const route = useRoute()
const o = computed(() => orders.find((x) => x.no === route.query.no) || orders.find((x) => x.type === '商品订单' && x.status === '待收货'))
const info = computed(() => logisticsOf(o.value))
</script>

<template>
  <AppScreen title="物流详情">
    <div class="pad stack">
      <section class="card card-pad item">
        <span class="thumb cover"><img :src="o.img" :alt="o.name" /></span>
        <span class="grow info">
          <b class="t-14">{{ o.name }}</b>
          <span class="t-12 muted">{{ o.desc }}</span>
          <span class="t-12 muted num">订单编号 {{ o.no }}</span>
        </span>
      </section>

      <section class="card card-pad carrier">
        <div class="between">
          <b class="t-15">{{ info.carrier }}</b>
          <span class="tag" :class="info.stage === '已签收' ? 'done' : ''">{{ info.stage }}</span>
        </div>
        <p class="t-13 muted">物流单号 <span class="num">{{ info.trackingNo }}</span></p>
      </section>

      <section class="card card-pad">
        <h2 class="sec-title">物流轨迹</h2>
        <ol class="timeline">
          <li v-for="(t, i) in info.tracks" :key="t.time" :class="{ cur: i === 0 }">
            <span class="dot" aria-hidden="true"></span>
            <b class="t-14">{{ t.title }}</b>
            <p class="t-13 muted">{{ t.content }}</p>
            <time class="t-12 muted num">{{ t.time }}</time>
          </li>
        </ol>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.item { display: flex; align-items: center; gap: 12px; }
.cover { flex: none; width: 72px; height: 72px; border-radius: 14px; }
.info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.carrier { display: flex; flex-direction: column; gap: 8px; }
.carrier p { margin: 0; }
.tag { padding: 3px 10px; font-size: 12px; font-weight: 600; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 999px; }
.tag.done { color: #6b7383; background: #f1f3f6; }
.timeline { margin: 6px 0 0; padding: 0; list-style: none; }
.timeline li { position: relative; display: flex; flex-direction: column; gap: 4px; padding: 0 0 18px 22px; }
.timeline li::before { content: ''; position: absolute; top: 14px; bottom: -4px; left: 5px; width: 1.5px; background: var(--c-line); }
.timeline li:last-child { padding-bottom: 0; }
.timeline li:last-child::before { display: none; }
.timeline p { margin: 0; line-height: 1.5; }
.dot { position: absolute; top: 4px; left: 0; width: 12px; height: 12px; background: #d5d9e0; border-radius: 50%; }
.cur .dot { background: var(--c-primary); box-shadow: 0 0 0 4px rgba(253, 139, 39, 0.18); }
.cur b { color: var(--c-primary-deep); }
</style>
