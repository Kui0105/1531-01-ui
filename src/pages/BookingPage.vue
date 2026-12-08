<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { coaches, services, stores } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const s = computed(() => services.find((x) => x.id === Number(route.query.id)) || services[0])

const days = [
  { w: '今天', d: '08' }, { w: '周三', d: '09' }, { w: '周四', d: '10' }, { w: '周五', d: '11' },
  { w: '周六', d: '12' }, { w: '周日', d: '13' }, { w: '周一', d: '14' },
]
const slots = ['09:00', '10:00', '11:00', '13:30', '14:00', '15:00', '16:00', '17:00', '19:00']
const full = ['09:00', '11:00', '17:00']
const day = ref(2)
const slot = ref('14:00')
const coach = ref(2)
</script>

<template>
  <AppScreen title="预约服务">
    <div class="pad stack">
      <section class="card card-pad svc">
        <span class="thumb svc-img"><img :src="s.img" alt="" /></span>
        <span class="grow">
          <b class="t-14">{{ s.name }}</b>
          <span class="t-12 muted" style="display: block; margin: 4px 0">{{ s.time }} · {{ s.cat }}</span>
          <span class="price"><small>¥</small>{{ s.price }}</span>
        </span>
      </section>

      <button class="card card-pad store" @click="nav.go('storeList')">
        <span class="ico"><Icon name="pin" :size="18" /></span>
        <span class="grow">
          <b class="t-14">{{ stores[0].name }}</b>
          <span class="t-12 muted ellipsis" style="display: block">{{ stores[0].addr }}</span>
        </span>
        <span class="t-12 muted row" style="gap: 2px">切换<Icon name="right" :size="12" /></span>
      </button>

      <section class="card card-pad sec">
        <h2 class="sec-title">选择康复师</h2>
        <div class="coaches" role="radiogroup">
          <button v-for="c in coaches" :key="c.id" class="co" :class="{ on: coach === c.id }" role="radio" :aria-checked="coach === c.id" @click="coach = c.id">
            <span class="avatar-round"><img :src="c.img" :alt="c.name" /></span>
            <b class="t-13">{{ c.name }}</b>
            <span class="t-12 muted">{{ c.title }}</span>
          </button>
        </div>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title">选择时间</h2>
          <span class="t-12 muted num">2026 年 12 月</span>
        </div>
        <div class="days chips" role="radiogroup">
          <button v-for="(d, i) in days" :key="d.d" class="day" :class="{ on: day === i }" role="radio" :aria-checked="day === i" @click="day = i">
            <span class="t-12">{{ d.w }}</span>
            <b class="num">{{ d.d }}</b>
          </button>
        </div>
        <div class="slots" role="radiogroup">
          <button
            v-for="t in slots"
            :key="t"
            class="slot num"
            :class="{ on: slot === t, full: full.includes(t) }"
            :disabled="full.includes(t)"
            role="radio"
            :aria-checked="slot === t"
            @click="slot = t"
          >
            {{ t }}<span v-if="full.includes(t)">约满</span>
          </button>
        </div>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">就诊人</span><span class="cell-value">王小乐（10 岁 · 男）</span><Icon name="right" :size="14" class="muted" /></div>
        <div class="cell"><span class="cell-label">优惠券</span><span class="cell-value t-orange">-¥100 新客评估券</span><Icon name="right" :size="14" class="muted" /></div>
        <div class="cell"><span class="cell-label">备注</span><span class="cell-value muted">选填，可告知康复师特殊情况</span></div>
      </section>
    </div>

    <template #footer>
      <span class="grow">
        <span class="t-12 muted">实付</span>
        <span class="price big"><small>¥</small>{{ s.price - 100 }}</span>
        <span class="t-12 muted num" style="display: block">12月{{ days[day].d }}日 {{ slot }}</span>
      </span>
      <button class="btn btn-primary" @click="nav.go('assessmentForm')">确认预约</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.svc { display: flex; gap: 12px; }
.svc-img { width: 72px; height: 72px; }
.store { display: flex; align-items: center; gap: 10px; text-align: left; }
.ico { display: grid; place-items: center; flex: none; width: 36px; height: 36px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 12px; }
.coaches { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.co { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 10px 4px; background: #f6f8fb; border-radius: 16px; box-shadow: inset 0 0 0 1.5px transparent; transition: box-shadow 0.2s, background 0.2s; }
.co.on { background: var(--c-primary-soft); box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.co .avatar-round { width: 48px; height: 48px; margin-bottom: 4px; }
.day { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: none; width: 52px; padding: 8px 0; color: #6b7383; background: #f6f8fb; border-radius: 14px; }
.day b { font-size: 18px; color: var(--c-ink); }
.day.on { color: #fff; background: var(--c-blue); box-shadow: 0 8px 16px -8px rgba(15, 63, 122, 0.7); }
.day.on b { color: #fff; }
.slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.slot { position: relative; height: 40px; font-size: 14px; font-weight: 600; background: #f6f8fb; border-radius: 12px; box-shadow: inset 0 0 0 1.5px transparent; }
.slot.on { color: var(--c-primary-deep); background: var(--c-primary-soft); box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.slot.full { color: #c3c8d0; }
.slot span { position: absolute; top: -6px; right: -4px; padding: 0 5px; font: 400 10px/16px var(--font-sans); color: #fff; background: #c3c8d0; border-radius: 6px; }
.price.big { font-size: 24px; }
</style>
