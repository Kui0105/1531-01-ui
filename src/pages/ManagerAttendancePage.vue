<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import BottomSheet from '../components/BottomSheet.vue'
import { currentManager } from '../employee.js'

const route = useRoute()
const me = computed(() => currentManager())
const day = computed(() => Number(route.query.d) || 10)
const date = computed(() => `2026-12-${String(day.value).padStart(2, '0')}`)
const weekday = computed(() => '日一二三四五六'[new Date(`${date.value}T12:00:00`).getDay()])

const people = computed(() => [
  { name: me.value.name, title: me.value.kind || '店长', img: '/assets/ip-xiaofan.png' },
  { name: '林教练', title: '高级康复师', img: '/assets/coach-lin.png' },
  { name: '赵教练', title: '高级康复师', img: '/assets/coach-zhao.png' },
  { name: '陈教练', title: '高级康复师', img: '/assets/coach-chen.png' },
  { name: '前台小周', title: '门店前台', img: '/assets/coach-lin.png' },
])
function statusOf(name) {
  if (weekday.value === '日') return '休息'
  if (name === '赵教练' && day.value === 11) return '休息'
  return '出勤'
}
const rows = computed(() => people.value.map((p) => ({ ...p, status: statusOf(p.name) })))
const presentCount = computed(() => rows.value.filter((r) => r.status === '出勤').length)
const picked = ref(null)
</script>

<template>
  <AppScreen title="出勤列表" role="manager">
    <div class="pad stack">
      <section class="card card-pad">
        <div class="between">
          <span>
            <b class="t-15">出勤列表</b>
            <span class="t-12 muted num block">{{ date }} 周{{ weekday }} · 点击查看当前状态</span>
          </span>
          <span class="tag num">{{ presentCount }} 人出勤</span>
        </div>
        <ul class="list">
          <li v-for="r in rows" :key="r.name">
            <button class="row" @click="picked = r">
              <span class="avatar-round ava"><img :src="r.img" :alt="`${r.name}头像`" /></span>
              <span class="grow">
                <b class="t-14">{{ r.name }}</b>
                <span class="t-12 muted block">{{ r.title }}</span>
              </span>
              <span class="st t-12" :class="{ off: r.status === '休息' }">{{ r.status }}</span>
              <span class="chev muted" aria-hidden="true">›</span>
            </button>
          </li>
        </ul>
      </section>
    </div>

    <template #overlay>
      <BottomSheet :open="!!picked" title="出勤状态" @close="picked = null">
        <template v-if="picked">
          <p class="t-13 muted num">{{ date }} · {{ picked.name }}</p>
          <p class="t-14">当前状态：<b :class="picked.status === '休息' ? 'muted' : 'ok'">{{ picked.status }}</b></p>
          <button class="btn btn-primary full" @click="picked = null">知道了</button>
        </template>
      </BottomSheet>
    </template>
  </AppScreen>
</template>

<style scoped>
.block { display: block; margin-top: 3px; }
.full { width: 100%; }
.tag { padding: 4px 10px; font-size: 12px; font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 999px; }
.list { display: flex; flex-direction: column; gap: 4px; margin: 12px 0 0; padding: 0; list-style: none; }
.row { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 0; text-align: left; }
.ava { width: 42px; height: 42px; }
.grow { flex: 1; min-width: 0; }
.st { padding: 3px 10px; font-weight: 700; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 999px; }
.st.off { color: #a8720e; background: #fdf3dc; }
.chev { font-size: 18px; }
.ok { color: var(--c-blue); }
</style>
