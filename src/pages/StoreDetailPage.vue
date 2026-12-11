<script setup>
import { computed, inject, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { coaches, services, stores } from '../data.js'
import { checkout } from '../checkout.js'

const nav = inject('nav')
const route = useRoute()
const picking = route.query.pick === '1'
const s = computed(() => stores.find((x) => x.id === Number(route.query.id)) || stores[0])
const slideLabels = ['门店环境', '训练与评估区域', '服务空间']
const storeCoaches = computed(() => s.value.coachIds.map((id) => coaches.find((c) => c.id === id)).filter(Boolean))
const storeServices = computed(() => s.value.serviceIds.map((id) => services.find((x) => x.id === id)).filter(Boolean))
const facts = computed(() => [
  ['所属城市', s.value.city],
  ['门店类型', s.value.type],
  ['联系电话', s.value.phone, 'phone'],
  ['休息区域', s.value.rest],
  ['特色设备', s.value.equipment],
  ['预约方式', s.value.booking],
])
const chosen = computed(() => checkout.storeId === s.value.id)

const slide = ref(0)
const dragX = ref(0)
let timer
let start = null
function go(i) {
  const n = s.value.gallery.length
  slide.value = (i + n) % n
}
function restart() {
  clearInterval(timer)
  timer = setInterval(() => { if (!start && !document.hidden) go(slide.value + 1) }, 3500)
}
function down(e) {
  start = { x: e.clientX, id: e.pointerId }
  clearInterval(timer)
  e.currentTarget.setPointerCapture(e.pointerId)
}
function move(e) {
  if (start && start.id === e.pointerId) dragX.value = e.clientX - start.x
}
function up(e) {
  if (!start || start.id !== e.pointerId) return
  const w = e.currentTarget.offsetWidth
  if (Math.abs(dragX.value) > w * 0.14) go(slide.value + (dragX.value < 0 ? 1 : -1))
  dragX.value = 0
  start = null
  restart()
}
onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))

function navigate() {
  nav.toast(`导航至 ${s.value.addr}`)
}
function call() {
  nav.toast(`拨打 ${s.value.phone}（原型预览）`)
}
function choose() {
  checkout.storeId = s.value.id
  nav.toast(`已选择 ${s.value.name}`)
  if (picking) nav.back()
}
</script>

<template>
  <AppScreen :title="s.name" immersive>
    <div
      class="gallery"
      role="region"
      aria-roledescription="carousel"
      :aria-label="`${s.name}门店图片`"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="up"
    >
      <div
        class="track"
        :class="{ dragging: dragX !== 0 }"
        :style="{ transform: `translateX(calc(${-slide * 100}% + ${dragX}px))` }"
      >
        <img
          v-for="(img, j) in s.gallery"
          :key="j"
          :src="img"
          :alt="`${s.name} · ${slideLabels[j]}`"
          :aria-hidden="j !== slide"
          draggable="false"
        />
      </div>
      <div class="dots" role="group" aria-label="门店图片轮播">
        <button
          v-for="(_, j) in s.gallery"
          :key="j"
          class="dot"
          :class="{ on: j === slide }"
          :aria-label="`查看第${j + 1}张门店图片`"
          :aria-pressed="j === slide"
          @click="go(j); restart()"
        ><span /></button>
      </div>
    </div>

    <div class="body pad stack">
      <section class="card card-pad basic">
        <h1>{{ s.name }}</h1>
        <p class="t-12 muted">营业时间 <span class="num">{{ s.hours }}</span> · 距您 <span class="num">{{ s.dist }}</span></p>
        <p class="addr t-13"><Icon name="pin" :size="14" class="t-blue" />{{ s.addr }}</p>
        <div class="acts">
          <button class="btn btn-line" @click="navigate"><Icon name="pin" :size="15" />一键导航</button>
          <button class="btn" :class="chosen ? 'btn-ghost' : 'btn-primary'" @click="choose">
            {{ chosen ? '当前门店' : '选择此门店' }}
          </button>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-title">门店信息</h2>
        <dl class="card facts">
          <div v-for="[k, v, kind] in facts" :key="k" class="fact">
            <dt>{{ k }}</dt>
            <dd>
              <button v-if="kind === 'phone'" class="phone num" @click="call">{{ v }}</button>
              <template v-else>{{ v }}</template>
            </dd>
          </div>
        </dl>
      </section>

      <section class="sec">
        <h2 class="sec-title">康复师</h2>
        <div class="card list">
          <button
            v-for="c in storeCoaches"
            :key="c.id"
            class="row-item"
            :aria-label="`查看${c.name}详情`"
            @click="nav.go('coach', { id: c.id })"
          >
            <span class="avatar-round av"><img :src="c.img" :alt="`${c.name}头像`" /></span>
            <span class="grow col">
              <span class="row"><b class="t-14">{{ c.name }}</b><span class="tag tag-blue">{{ c.title }}</span></span>
              <span class="t-12 sub ellipsis">擅长{{ c.skills.join('、') }}</span>
              <span class="t-12 muted">从业 {{ c.years }} 年 · 评分 {{ c.rating }} · 评价 {{ c.reviews }}</span>
            </span>
            <Icon name="right" :size="16" class="muted" />
          </button>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-title">可预约服务</h2>
        <div class="card list">
          <button
            v-for="x in storeServices"
            :key="x.id"
            class="row-item"
            :aria-label="`查看${x.name}详情`"
            @click="nav.go('serviceDetail', { id: x.id })"
          >
            <span class="thumb svc-img"><img :src="x.img" alt="" /></span>
            <span class="grow col">
              <b class="t-14 ellipsis">{{ x.name }}</b>
              <span class="row">
                <span class="t-12 muted">{{ x.time }}</span>
                <span class="tag" :class="{ 'tag-blue': x.tag === '评估' }">{{ x.tag === '评估' ? '专业评估' : x.tag }}</span>
              </span>
              <span class="price"><small>¥</small>{{ x.price }}</span>
            </span>
            <Icon name="right" :size="16" class="muted" />
          </button>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.gallery { position: relative; height: 260px; overflow: hidden; touch-action: pan-y; user-select: none; }
.track { display: flex; height: 100%; transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
.track.dragging { transition: none; }
.track img { flex: none; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
.dots { position: absolute; left: 0; right: 0; bottom: 52px; display: flex; justify-content: center; gap: 2px; }
.dot { display: grid; place-items: center; width: 22px; height: 22px; }
.dot span { width: 6px; height: 6px; background: rgba(255, 255, 255, 0.6); border-radius: 3px; transition: width 0.25s, background 0.25s; }
.dot.on span { width: 16px; background: #fff; }
.body { position: relative; margin-top: -40px; }
.basic { display: flex; flex-direction: column; gap: 6px; }
.basic h1 { margin: 0; font-size: 20px; font-weight: 800; }
.basic p { margin: 0; }
.addr { display: flex; align-items: flex-start; gap: 4px; color: #4a5262; line-height: 1.5; }
.addr svg { flex: none; margin-top: 3px; }
.acts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 6px; }
.acts .btn { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
.facts { margin: 0; padding: 4px 16px; }
.fact { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f0f2f6; }
.fact:last-child { border-bottom: 0; }
.fact dt { flex: none; width: 64px; font-size: 13px; color: var(--c-muted, #8a93a3); }
.fact dd { flex: 1; margin: 0; font-size: 13px; line-height: 1.5; color: #1f2633; }
.phone { color: var(--c-blue); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.list { padding: 0 14px; }
.row-item { display: flex; align-items: center; gap: 12px; width: 100%; padding: 14px 0; text-align: left; border-bottom: 1px solid #f0f2f6; }
.row-item:last-child { border-bottom: 0; }
.av { width: 48px; height: 48px; flex: none; }
.col { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.sub { color: #4a5262; }
.svc-img { width: 64px; height: 64px; flex: none; }
</style>
