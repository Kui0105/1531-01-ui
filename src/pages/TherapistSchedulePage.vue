<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const week = ref('本周')
const thisWeek = [
  { d: 7, w: '一', off: false }, { d: 8, w: '二', off: false }, { d: 9, w: '三', off: false },
  { d: 10, w: '四', off: false }, { d: 11, w: '五', off: false }, { d: 12, w: '六', off: true }, { d: 13, w: '日', off: true },
]
const nextWeek = ref([
  { d: 14, w: '一', off: false }, { d: 15, w: '二', off: false }, { d: 16, w: '三', off: false },
  { d: 17, w: '四', off: false }, { d: 18, w: '五', off: false }, { d: 19, w: '六', off: true }, { d: 20, w: '日', off: true },
])
const days = computed(() => (week.value === '本周' ? thisWeek : nextWeek.value))
const active = ref(9)
const legend = [
  { k: 'free', t: '空闲' }, { k: 'busy', t: '忙碌' }, { k: 'used', t: '占用' }, { k: 'rest', t: '休息' },
]
const map = { '09:00': 'rest', '09:30': 'rest', '10:00': 'rest', '10:30': 'rest', '11:30': 'used', '14:00': 'busy', '16:00': 'busy', '20:00': 'rest', '20:30': 'rest' }
const slots = Array.from({ length: 24 }, (_, i) => {
  const h = String(9 + Math.floor(i / 2)).padStart(2, '0')
  const t = `${h}:${i % 2 ? '30' : '00'}`
  return { t, k: map[t] || 'free' }
})
const label = Object.fromEntries(legend.map((l) => [l.k, l.t]))

function pick(day) {
  if (week.value === '本周') return (active.value = day.d)
  const offs = nextWeek.value.filter((x) => x.off).length
  if (!day.off && offs >= 5) return nav.toast('每月最多设置 5 天休息日')
  day.off = !day.off
  nav.toast(`${day.d} 日已设为${day.off ? '休息' : '上班'}`)
}
</script>

<template>
  <AppScreen title="排班" tab="therapistSchedule" role="employee" :back="false">
    <div class="pad stack">
      <section class="card card-pad">
        <div class="between">
          <h2 class="sec-title">康复师排班 <span class="t-12 muted num">{{ week === '本周' ? '12/7 - 12/13' : '12/14 - 12/20' }}</span></h2>
          <div class="chips"><button v-for="w in ['本周', '下周']" :key="w" class="chip" :class="{ 'on-blue': week === w }" @click="week = w">{{ w }}</button></div>
        </div>
        <div class="days">
          <button v-for="d in days" :key="d.d" class="day" :class="{ on: week === '本周' && active === d.d, off: d.off }" @click="pick(d)">
            <b class="num">{{ d.d }}</b><span>{{ d.w }}</span><small>{{ d.off ? '休息' : '上班' }}</small>
          </button>
        </div>
        <p class="t-12 muted tip">{{ week === '本周' ? '本周排班仅查看，下周可设置每月最多 5 天休息日。' : '点击日期切换上班 / 休息，每月最多 5 天休息日。' }}</p>
      </section>
      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">预约时段</h2><button class="t-12 t-blue" @click="nav.go('employee')">预约服务</button></div>
        <div class="legend">
          <span v-for="l in legend" :key="l.k" class="t-12 muted row lg"><i :class="l.k"></i>{{ l.t }}</span>
        </div>
        <div class="slots">
          <span v-for="s in slots" :key="s.t" class="slot num" :class="s.k">{{ s.t }}<small>{{ label[s.k] }}</small></span>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-top: 12px; }
.day { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 0; font-size: 12px; background: #f7f9fc; border-radius: 12px; }
.day b { font-size: 16px; }
.day small { font-size: 10px; color: var(--c-blue); }
.day.off small { color: #9aa1ad; }
.day.on { color: #fff; background: var(--c-primary); }
.day.on small { color: #fff; }
.tip { margin: 10px 0 0; }
.legend { display: flex; gap: 14px; margin: 10px 0; }
.lg { gap: 4px; }
.lg i { width: 10px; height: 10px; border-radius: 3px; }
.slots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.slot { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 0; font-size: 13px; border-radius: 10px; }
.slot small { font-size: 10px; }
.free, i.free { color: var(--c-blue); background: var(--c-blue-soft); }
.busy, i.busy { color: var(--c-primary-deep); background: var(--c-primary-soft); }
.used, i.used { color: #fff; background: var(--c-primary); }
.rest, i.rest { color: #9aa1ad; background: #f1f3f6; }
</style>
