<script setup>
import { computed, inject, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import Icon from '../components/Icon.vue'
import { coaches, services, stores } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const s = computed(() => services.find((x) => x.id === Number(route.query.id)) || services[0])
const assess = computed(() => route.query.kind === 'assess' || (!route.query.kind && s.value.tag === '评估'))
const orderNo = route.query.no || 'LF202612100036'
const now = computed(() => route.query.mode === 'now')
const title = computed(() => (now.value ? (assess.value ? '立即评估' : '立即服务') : assess.value ? '预约评估' : '预约服务'))
const nowTime = (() => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
})()

const storeCoaches = { 1: [1, 2, 3], 2: [1, 3], 3: [2] }
const store = ref(Number(route.query.store) || 1)
const storeCoachList = computed(() => coaches.filter((c) => storeCoaches[store.value]?.includes(c.id)))
const coach = ref(null)
watch(store, () => {
  if (!storeCoachList.value.some((c) => c.id === coach.value)) coach.value = null
})

const days = [
  { w: '今天', d: '10' }, { w: '周五', d: '11' }, { w: '周六', d: '12' }, { w: '周日', d: '13' },
  { w: '周一', d: '14' }, { w: '周二', d: '15' }, { w: '周三', d: '16' },
]
const slots = ['09:00', '10:00', '11:00', '13:30', '14:00', '15:00', '16:00', '17:00', '19:00']
const full = computed(() => (coach.value === 1 ? ['09:00', '14:00'] : ['09:00', '11:00', '17:00']))
const day = ref(1)
const slot = ref('')

const ready = computed(() => coach.value && (now.value || slot.value))
const curStore = computed(() => stores.find((x) => x.id === store.value))
const curCoach = computed(() => coaches.find((c) => c.id === coach.value))

const confirming = ref(false)
const confirmMsg = computed(
  () => `${curStore.value?.name} · ${curCoach.value?.name || ''}\n12月${days[day.value].d}日 ${slot.value} · ${s.value.name}`,
)
function bookingSuccess() {
  confirming.value = false
  nav.toast('预约成功')
  nav.go('userAssessment', { id: s.value.id, no: orderNo, store: store.value, coach: coach.value, date: `12月${days[day.value].d}日`, time: slot.value })
}

function pickStore(st) {
  if (!st.open) return nav.toast('该门店暂停营业')
  store.value = st.id
}
function confirm() {
  if (!coach.value) return nav.toast('请选择康复师')
  if (now.value) {
    const q = { id: s.value.id, no: orderNo, store: store.value, coach: coach.value, date: '今天', time: nowTime, mode: 'now' }
    if (assess.value) {
      nav.toast('已通知康复师，请填写评估资料')
      return nav.go('userAssessment', q)
    }
    nav.toast('已通知康复师，请出示核销码开始服务')
    return nav.go('bookingDetail', q)
  }
  if (!slot.value) return nav.toast('请选择预约时间')
  const q = { id: s.value.id, no: orderNo, store: store.value, coach: coach.value, date: `12月${days[day.value].d}日`, time: slot.value }
  if (assess.value) {
    confirming.value = true
  } else {
    nav.toast('预约成功')
    nav.go('bookingDetail', q)
  }
}
</script>

<template>
  <AppScreen :title="title">
    <div class="pad stack">
      <section v-if="now" class="now-tip card card-pad" role="note">
        <span class="now-ico"><Icon name="clock" :size="18" /></span>
        <span class="grow">
          <b class="t-14">已到店，无需预约时间</b>
          <span class="t-12 block-tight">选择所在门店与康复师，即可{{ assess ? '开始评估' : '开始服务' }}</span>
        </span>
      </section>

      <section class="card card-pad svc">
        <span class="thumb svc-img"><img :src="s.img" :alt="s.name" /></span>
        <span class="grow">
          <b class="t-14">{{ s.name }}</b>
          <span class="t-12 muted block">{{ s.time }} · {{ assess ? '专业评估' : s.cat }}</span>
          <span class="paid t-12">已购买 · 订单 <span class="num">{{ orderNo }}</span></span>
        </span>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title"><span class="step num">1</span>{{ now ? '选择您所在门店' : '选择门店' }}</h2>
          <button class="t-12 muted row" style="gap: 2px" @click="nav.go('storeList')">其他门店<Icon name="right" :size="12" /></button>
        </div>
        <div class="stores" role="radiogroup" aria-label="选择门店">
          <button
            v-for="st in stores"
            :key="st.id"
            class="st"
            :class="{ on: store === st.id, off: !st.open }"
            role="radio"
            :aria-checked="store === st.id"
            :aria-disabled="!st.open"
            @click="pickStore(st)"
          >
            <span class="thumb st-img"><img :src="st.img" :alt="st.name" /></span>
            <span class="grow st-info">
              <b class="t-14 ellipsis">{{ st.name }}</b>
              <span class="t-12 muted ellipsis">{{ st.addr }}</span>
              <span class="t-12 muted num">{{ st.open ? `营业 ${st.hours}` : '暂停营业' }} · 距您 {{ st.dist }}</span>
            </span>
            <span class="radio" aria-hidden="true"><Icon v-if="store === st.id" name="check" :size="12" :stroke="3" /></span>
          </button>
        </div>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title"><span class="step num">2</span>选择康复师</h2>
          <span class="t-12 muted">{{ curStore.name }} · {{ storeCoachList.length }} 位{{ now ? '在岗' : '可约' }}</span>
        </div>
        <div class="coaches" role="radiogroup" aria-label="选择康复师">
          <button v-for="c in storeCoachList" :key="c.id" class="co" :class="{ on: coach === c.id }" role="radio" :aria-checked="coach === c.id" @click="coach = c.id">
            <span class="avatar-round"><img :src="c.img" :alt="c.name" /></span>
            <b class="t-13">{{ c.name }}</b>
            <span class="t-12 muted">{{ c.title }}</span>
            <span class="t-12 t-orange num">评分 {{ c.rating }}</span>
          </button>
        </div>
      </section>

      <section v-if="!now" class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title"><span class="step num">3</span>选择时间</h2>
          <span class="t-12 muted num">2026 年 12 月</span>
        </div>
        <p v-if="!coach" class="t-12 muted tip">请先选择康复师，查看可预约时段</p>
        <template v-else>
          <div class="days chips" role="radiogroup" aria-label="选择日期">
            <button v-for="(d, i) in days" :key="d.d" class="day" :class="{ on: day === i }" role="radio" :aria-checked="day === i" @click="day = i; slot = ''">
              <span class="t-12">{{ d.w }}</span>
              <b class="num">{{ d.d }}</b>
            </button>
          </div>
          <div class="slots" role="radiogroup" aria-label="选择时段">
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
        </template>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">{{ assess ? '评估对象' : '服务对象' }}</span><span class="cell-value">王小乐（10 岁 · 男）</span><Icon name="right" :size="14" class="muted" /></div>
        <div class="cell"><span class="cell-label">本次核销</span><span class="cell-value">1 次（订单已支付）</span></div>
        <div class="cell"><span class="cell-label">备注</span><span class="cell-value muted">选填，可告知康复师特殊情况</span></div>
      </section>
      <p class="t-12 muted note">{{ now ? '确认后将通知康复师接待，请在前台出示核销码。' : '预约成功后可在「我的预约」查看，到店前 24 小时可免费改约。' }}</p>
    </div>

    <template #footer>
      <span class="grow summary">
        <b class="t-13 ellipsis">{{ curStore.name }}{{ curCoach ? ` · ${curCoach.name}` : '' }}</b>
        <span class="t-12 muted num">{{ now ? `今天 ${nowTime} · 到店即服务` : slot ? `12月${days[day].d}日 ${slot}` : '未选择时间' }}</span>
      </span>
      <button class="btn btn-primary" :class="{ dim: !ready }" @click="confirm">{{ now ? (assess ? '开始评估' : '开始服务') : assess ? '确认预约评估' : '确认预约' }}</button>
    </template>

    <template #overlay>
      <ConfirmDialog
        :open="confirming"
        title="确认预约"
        :message="confirmMsg"
        cancel-text="再看看"
        confirm-text="确认预约"
        @cancel="confirming = false"
        @confirm="bookingSuccess"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.svc { display: flex; gap: 12px; }
.svc-img { width: 72px; height: 72px; }
.block { display: block; margin: 4px 0 6px; }
.paid { display: inline-block; padding: 0 8px; line-height: 20px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 8px; }
.sec-title { display: flex; align-items: center; gap: 8px; }
.step { display: grid; place-items: center; width: 18px; height: 18px; font-size: 11px; color: #fff; background: var(--c-primary); border-radius: 50%; }
.stores { display: flex; flex-direction: column; gap: 10px; }
.st { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px; text-align: left; background: #f6f8fb; border-radius: 16px; box-shadow: inset 0 0 0 1.5px transparent; transition: box-shadow 0.2s, background 0.2s; }
.st.on { background: var(--c-primary-soft); box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.st.off { opacity: 0.5; }
.st-img { flex: none; width: 52px; height: 52px; border-radius: 12px; }
.st-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.radio { display: grid; place-items: center; flex: none; width: 20px; height: 20px; color: #fff; border-radius: 50%; box-shadow: inset 0 0 0 1.5px #c9ced8; }
.st.on .radio { background: var(--c-primary); box-shadow: none; }
.coaches { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.co { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 10px 4px; background: #f6f8fb; border-radius: 16px; box-shadow: inset 0 0 0 1.5px transparent; transition: box-shadow 0.2s, background 0.2s; }
.co.on { background: var(--c-primary-soft); box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.co .avatar-round { width: 48px; height: 48px; margin-bottom: 4px; }
.tip { margin: 0; padding: 14px 0; text-align: center; background: #f6f8fb; border-radius: 12px; }
.day { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: none; width: 52px; padding: 8px 0; color: #6b7383; background: #f6f8fb; border-radius: 14px; }
.day b { font-size: 18px; color: var(--c-ink); }
.day.on { color: #fff; background: var(--c-blue); box-shadow: 0 8px 16px -8px rgba(15, 63, 122, 0.7); }
.day.on b { color: #fff; }
.slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.slot { position: relative; height: 40px; font-size: 14px; font-weight: 600; background: #f6f8fb; border-radius: 12px; box-shadow: inset 0 0 0 1.5px transparent; }
.slot.on { color: var(--c-primary-deep); background: var(--c-primary-soft); box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.slot.full { color: #c3c8d0; }
.slot span { position: absolute; top: -6px; right: -4px; padding: 0 5px; font: 400 10px/16px var(--font-sans); color: #fff; background: #c3c8d0; border-radius: 6px; }
.note { margin: 0; padding: 0 4px; }
.now-tip { display: flex; align-items: center; gap: 12px; color: var(--c-primary-deep); background: var(--c-primary-soft); }
.now-ico { display: grid; place-items: center; flex: none; width: 36px; height: 36px; color: #fff; background: var(--c-primary); border-radius: 12px; }
.block-tight { display: block; margin-top: 2px; }
.summary { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dim { opacity: 0.55; }
</style>
