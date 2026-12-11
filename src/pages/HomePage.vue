<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { session } from '../session.js'

const emit = defineEmits(['navigate', 'toast'])

const newCoupons = [
  { amount: 20, title: '新人立减券', rule: '无门槛 · 全部服务可用' },
  { amount: 50, title: '评估体验券', rule: '满 199 可用 · 首次评估专享' },
]

function claimNewCoupons() {
  session.newCouponPending = false
  session.newCouponClaimed = true
  emit('toast', '新人优惠券已领取，可在「我的优惠券」查看')
}

function skipNewCoupons() {
  session.newCouponPending = false
}

const banners = [
  { src: '/assets/hero-leap.png', alt: '女子身着橙色运动背心跃起舞动', title: ['青少年运动', '脑科学评估'], sub: '专注力 · 协调性 · 反应力' },
  { src: '/assets/hero-run.png', alt: '男子在明亮训练馆中冲刺奔跑', title: ['精准运动', '损伤评估'], sub: '找准伤因 · 定制康复方案' },
  { src: '/assets/hero-stretch.png', alt: '女子在训练馆中进行站姿拉伸', title: ['青少年儿童', '营养评估'], sub: '科学膳食 · 助力成长发育' },
]

const categories = [
  { v: '运动放松', img: '/assets/icons/icon-relax-white.png' },
  { v: '运动康复', img: '/assets/icons/icon-rehab-white.png' },
  { v: '运动脑科学', img: '/assets/icons/icon-brain-white.png' },
  { v: '运动营养', img: '/assets/icons/icon-nutrition-white.png' },
]

const coaches = [
  { name: '林教练', title: '资深康复师', rating: '4.9', reviews: 128, img: '/assets/coach-lin.png' },
  { name: '赵教练', title: '康复治疗师', rating: '4.9', reviews: 96, img: '/assets/coach-zhao.png' },
  { name: '陈教练', title: '运动康复师', rating: '4.8', reviews: 112, img: '/assets/coach-chen.png' },
]

const services = [
  { i: 7, name: '膝关节运动康复', time: '50分钟', tag: '到店康复', price: '328', img: '/assets/service-knee.png' },
  { i: 8, name: '颈肩腰放松疗程', time: '45分钟', tag: '到店康复', price: '268', img: '/assets/service-back.png' },
]

const tabs = [
  { go: 'home', label: '首页', icon: 'home' },
  { go: 'serviceList', label: '服务', icon: 'service' },
  { go: 'products', label: '商城', icon: 'mall' },
  { go: 'messages', label: '消息', icon: 'message', badge: 3 },
  { go: 'my', label: '我的', icon: 'my' },
]

const active = ref(0)
let timer

function goTo(index) {
  active.value = (index + banners.length) % banners.length
  restart()
}

function next() {
  active.value = (active.value + 1) % banners.length
}

function pause() {
  clearInterval(timer)
}

function restart() {
  clearInterval(timer)
  timer = setInterval(next, 4500)
}

let touchX = 0
function onTouchStart(e) {
  touchX = e.touches[0].clientX
  clearInterval(timer)
}
function onTouchEnd(e) {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 40) {
    goTo(active.value + (dx < 0 ? 1 : -1))
  } else {
    restart()
  }
}

const current = computed(() => banners[active.value])

const scroller = ref(null)
const scrolled = ref(false)
function onScroll(event) {
  const el = event?.currentTarget ?? scroller.value
  if (!el) return
  scrolled.value = el.scrollTop > 8
}

let observer
onMounted(() => {
  restart()
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      })
    },
    { root: scroller.value, threshold: 0.15 },
  )
  scroller.value.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => {
  clearInterval(timer)
  observer?.disconnect()
})

function onService() {
  emit('toast', '小凡正在为您接入在线客服')
  emit('navigate', 'messages')
}

function onCategory(v) {
  emit('navigate', 'serviceList', { cat: v })
}

// Touch already scrolls natively; pointer drag lets mouse users swipe the coach row too.
const dragging = ref(false)
let drag = null
let dragMoved = false
function onDragStart(e) {
  if (e.pointerType !== 'mouse') return
  drag = { x: e.clientX, left: e.currentTarget.scrollLeft, el: e.currentTarget }
  dragMoved = false
}
function onDragMove(e) {
  if (!drag) return
  const dx = e.clientX - drag.x
  if (!dragMoved && Math.abs(dx) < 5) return
  dragMoved = true
  dragging.value = true
  drag.el.scrollLeft = drag.left - dx
}
function onDragEnd() {
  drag = null
  dragging.value = false
}
function onDragClick(e) {
  if (!dragMoved) return
  e.preventDefault()
  e.stopPropagation()
  dragMoved = false
}
</script>

<template>
  <div id="screen" class="screen">
    <div class="status" :class="{ solid: scrolled }">
      <span class="status-time">9:41</span>
      <span class="status-icons" aria-label="蜂窝信号满格，Wi-Fi 已连接，电量充足">
        <i class="sig" aria-hidden="true"><b></b><b></b><b></b><b></b></i>
        <i class="wifi" aria-hidden="true"></i>
        <i class="bat" aria-hidden="true"></i>
      </span>
    </div>
    <div class="wxbar" :class="{ solid: scrolled }">
      <button id="backBtn" hidden>‹</button>
      <span id="wxTitle" hidden></span>
      <button class="store" data-go="storeList" aria-label="选择门店：静安运动康复中心" @click="emit('navigate', 'storeList')">
        <span class="store-pin" aria-hidden="true"></span>
        <span class="store-name">静安运动康复中心</span>
        <img src="/assets/icons/icon-chevdown-ink.png" alt="" class="ico-12 store-chev" />
      </button>
      <div class="capsule" aria-label="微信小程序菜单与关闭">
        <span class="cap-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="cap-split"></span>
        <span class="cap-ring"></span>
      </div>
    </div>

    <div id="view" ref="scroller" class="view" @scroll.passive="onScroll">
      <section
        class="hero"
        data-carousel="home"
        role="region"
        aria-roledescription="carousel"
        aria-label="首页康复服务轮播图"
        @touchstart.passive="onTouchStart"
        @touchend="onTouchEnd"
        @mouseenter="pause"
        @mouseleave="restart"
      >
        <div class="hero-media" aria-live="polite">
          <img
            v-for="(b, i) in banners"
            :key="b.src"
            :src="b.src"
            :alt="b.alt"
            :aria-hidden="i !== active ? 'true' : undefined"
            draggable="false"
            class="hero-img"
            :class="{ on: i === active }"
          />
        </div>
        <div class="hero-veil" aria-hidden="true"></div>

        <div class="hero-top">
          <button class="search" data-go="search" aria-label="搜索服务" @click="emit('navigate', 'search')">
            <img src="/assets/icons/icon-search-gray.png" alt="" class="ico-16" />
            <span>搜索服务</span>
          </button>
        </div>

        <Transition name="copy" mode="out-in">
          <div :key="active" class="hero-copy">
            <span class="hero-eyebrow">乐凡乐享 · 专业评估</span>
            <h1 class="hero-title"><span v-for="line in current.title" :key="line">{{ line }}</span></h1>
            <ul class="hero-pills">
              <li v-for="p in current.sub.split(' · ')" :key="p">{{ p }}</li>
            </ul>
          </div>
        </Transition>

        <div class="dots" role="group" aria-label="选择首页康复服务图片">
          <button
            v-for="(b, i) in banners"
            :key="i"
            class="dot"
            :class="{ on: active === i }"
            data-carousel-dot="home"
            :data-index="i"
            :aria-label="`第 ${i + 1} 张，共 ${banners.length} 张`"
            :aria-current="active === i ? 'true' : 'false'"
            @click="goTo(i)"
          >
            <span></span>
          </button>
        </div>
      </section>

      <div class="home">
        <div class="home-top">
        <div class="notice" role="region" aria-label="平台公告">
          <span class="notice-tag">平台公告</span>
          <span class="notice-copy">科学康复，从专业评估开始</span>
          <button class="notice-more" data-go="announcements" @click="emit('navigate', 'announcements')">
            更多<img src="/assets/icons/icon-chevright-gray.png" alt="" class="ico-12" />
          </button>
        </div>
        <div class="cats reveal is-in" role="group" aria-label="运动康复服务分类">
          <button
            v-for="(c, i) in categories"
            :key="c.v"
            class="cat"
            :style="{ '--d': `${i * 70}ms` }"
            data-act="serviceCategory"
            :data-v="c.v"
            @click="onCategory(c.v)"
          >
            <span class="cat-ico">
              <img :src="c.img" alt="" />
            </span>
            <b>{{ c.v }}</b>
          </button>
        </div>
        </div>

        <section class="sec reveal" aria-labelledby="sec-coach">
          <div class="sec-head">
            <h2 id="sec-coach" class="sec-title">推荐康复师</h2>
          </div>
          <div
            class="coach-list"
            :class="{ dragging }"
            @pointerdown="onDragStart"
            @pointermove="onDragMove"
            @pointerup="onDragEnd"
            @pointerleave="onDragEnd"
            @click.capture="onDragClick"
          >
            <button
              v-for="(c, i) in coaches"
              :key="c.name"
              class="coach"
              data-act="coach"
              :data-i="i"
              :aria-label="`查看${c.name}详情，${c.title}，评分 ${c.rating}，${c.reviews} 条评价`"
              @click="emit('navigate', 'coach')"
            >
              <span class="avatar">
                <img :src="c.img" alt="" class="avatar-photo" />
              </span>
              <span class="coach-row">
                <b class="coach-name">{{ c.name }}</b>
                <span class="coach-tag">{{ c.title }}</span>
              </span>
              <span class="coach-rate">
                <img src="/assets/icons/icon-star-orange.png" alt="" class="ico-12" />
                <b>{{ c.rating }}</b>
                <span>· {{ c.reviews }} 条评价</span>
              </span>
            </button>
          </div>
        </section>

        <section class="sec reveal" aria-labelledby="sec-service">
          <div class="sec-head">
            <h2 id="sec-service" class="sec-title">热门服务</h2>
            <button class="sec-more" @click="emit('navigate', 'serviceList')">全部服务<img src="/assets/icons/icon-chevright-gray.png" alt="" class="ico-12" /></button>
          </div>
          <div class="svc-list">
            <button
              v-for="s in services"
              :key="s.i"
              class="svc"
              data-act="service"
              :data-i="s.i"
              :aria-label="`查看${s.name}详情，${s.time}，¥${s.price}`"
              @click="emit('navigate', 'serviceDetail')"
            >
              <span class="svc-img">
                <img :src="s.img" alt="" />
              </span>
              <span class="svc-body">
                <strong class="svc-name">{{ s.name }}</strong>
                <span class="svc-meta">
                  <span class="svc-time">
                    <img src="/assets/icons/icon-clock-gray.png" alt="" class="ico-12" />
                    {{ s.time }}
                  </span>
                  <span class="svc-tag">{{ s.tag }}</span>
                </span>
                <span class="svc-price"><small>¥</small>{{ s.price }}</span>
              </span>
              <span class="svc-go" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </span>
            </button>
          </div>
        </section>
      </div>
    </div>

    <button class="cs-fab" aria-label="在线客服，小凡为您服务" @click="onService">
      <span class="cs-avatar">
        <img src="/assets/ip-xiaofan.png" alt="" draggable="false" />
        <i class="cs-online" aria-hidden="true"></i>
      </span>
      <span class="cs-label">在线客服</span>
    </button>

    <nav id="tabbar" class="tabbar" aria-label="主导航">
      <button
        v-for="t in tabs"
        :key="t.go"
        class="tab"
        :class="{ on: t.go === 'home' }"
        :data-go="t.go"
        :aria-current="t.go === 'home' ? 'page' : undefined"
        @click="t.go !== 'home' && emit('navigate', t.go)"
      >
        <span class="tab-ico">
          <img :src="`/assets/icons/icon-${t.icon}-${t.go === 'home' ? 'orange' : 'gray'}.png`" alt="" />
          <span v-if="t.badge" class="badge" :aria-label="`${t.badge} 条未读消息`">{{ t.badge }}</span>
        </span>
        <span>{{ t.label }}</span>
      </button>
    </nav>
    <div class="home-indicator" aria-hidden="true"><div></div></div>

    <Transition name="gift">
      <div v-if="session.newCouponPending" class="gift-mask" role="dialog" aria-modal="true" aria-labelledby="gift-title">
        <div class="gift">
          <div class="gift-head">
            <img src="/assets/ip-xiaofan.png" alt="" class="gift-ip" />
            <p class="gift-kicker">WELCOME GIFT</p>
            <h2 id="gift-title" class="gift-title">新人专享礼包</h2>
            <p class="gift-sub">欢迎加入了凡乐享，送您 2 张优惠券</p>
          </div>
          <ul class="gift-list">
            <li v-for="c in newCoupons" :key="c.title" class="gift-coupon">
              <span class="gift-amount"><small>¥</small>{{ c.amount }}</span>
              <span class="gift-info">
                <b>{{ c.title }}</b>
                <span>{{ c.rule }}</span>
              </span>
            </li>
          </ul>
          <p class="gift-note">领取后 30 天内有效</p>
          <button class="gift-claim" @click="claimNewCoupons">立即领取</button>
          <button class="gift-skip" @click="skipNewCoupons">暂不领取</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.gift-mask {
  position: absolute;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 32px;
  background: rgba(16, 24, 40, 0.58);
  backdrop-filter: blur(2px);
}
.gift {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  width: 100%;
  padding: 0 18px 16px;
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 24px 48px -16px rgba(16, 24, 40, 0.45);
  overflow: hidden;
}
.gift-head {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0 -18px;
  padding: 22px 20px 20px;
  color: #fff;
  background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep));
}
.gift-head p,
.gift-head h2 { margin: 0; }
.gift-ip {
  position: absolute;
  right: 6px;
  bottom: -4px;
  width: 92px;
  height: 92px;
  object-fit: contain;
}
.gift-kicker { font: 700 11px/1 var(--font-num); letter-spacing: 0.16em; opacity: 0.85; }
.gift-title { font-size: 22px; font-weight: 800; letter-spacing: 0.04em; }
.gift-sub { max-width: 170px; font-size: 12px; line-height: 1.5; opacity: 0.92; }
.gift-list { display: flex; flex-direction: column; gap: 10px; margin: 4px 0 0; padding: 0; list-style: none; }
.gift-coupon {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border: 1px dashed rgba(253, 120, 20, 0.45);
  border-radius: 14px;
  background: #fff6ee;
}
.gift-amount {
  flex: none;
  min-width: 58px;
  font: 800 28px/1 var(--font-num);
  color: var(--c-primary-deep);
}
.gift-amount small { font-size: 14px; margin-right: 1px; }
.gift-info { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.gift-info b { font-size: 14px; color: var(--c-ink); }
.gift-info span { font-size: 12px; color: #8a909c; }
.gift-note { margin: 0; text-align: center; font-size: 12px; color: #8a909c; }
.gift-claim {
  height: 44px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #fff;
  border-radius: 22px;
  background: linear-gradient(135deg, #ffa043, var(--c-primary) 45%, var(--c-primary-deep));
  box-shadow: 0 10px 22px -8px rgba(234, 111, 11, 0.7);
}
.gift-claim:active { transform: scale(0.97); }
.gift-skip { align-self: center; padding: 2px 10px; font-size: 13px; color: #8a909c; }
.gift-enter-active,
.gift-leave-active { transition: opacity 0.3s var(--ease); }
.gift-enter-active .gift,
.gift-leave-active .gift { transition: transform 0.35s var(--ease); }
.gift-enter-from,
.gift-leave-to { opacity: 0; }
.gift-enter-from .gift,
.gift-leave-to .gift { transform: translateY(16px) scale(0.96); }

.screen {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(180deg, #eef4fc 0%, #f7f9fc 40%, #fbfcfe 100%);
}

.ico-12 { width: 12px; height: 12px; }
.ico-16 { width: 16px; height: 16px; }

/* status + wx bar */
.status,
.wxbar {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 20;
  color: var(--c-ink);
  transition: background 0.3s var(--ease), box-shadow 0.3s var(--ease);
}
.status {
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 47px;
  padding: 14px 30px 0 34px;
}
.status.solid,
.wxbar.solid {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.wxbar.solid { box-shadow: 0 1px 0 rgba(27, 34, 48, 0.06); }
.status-time { font: 600 15px/1 var(--font-num); }
.status-icons {
  display: flex;
  align-items: center;
  gap: 5px;
}
.sig {
  display: flex;
  align-items: flex-end;
  gap: 1.5px;
  height: 11px;
}
.sig b {
  width: 3px;
  background: currentColor;
  border-radius: 1px;
}
.sig b:nth-child(1) { height: 4px; }
.sig b:nth-child(2) { height: 6px; }
.sig b:nth-child(3) { height: 8.5px; }
.sig b:nth-child(4) { height: 11px; }
.wifi {
  width: 15px;
  height: 11px;
  background: currentColor;
  clip-path: polygon(50% 100%, 0 30%, 15% 12%, 50% 0, 85% 12%, 100% 30%);
  border-radius: 2px;
}
.bat {
  position: relative;
  width: 24px;
  height: 11px;
  border: 1.5px solid currentColor;
  border-radius: 3.5px;
}
.bat::after {
  content: '';
  position: absolute;
  inset: 1.5px 3px 1.5px 1.5px;
  background: currentColor;
  border-radius: 1.5px;
}
.wxbar {
  top: 47px;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 108px 0 12px;
}
.capsule {
  position: absolute;
  right: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid rgba(27, 34, 48, 0.06);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.cap-dots {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 16px;
}
.cap-dots i {
  flex-shrink: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
}
.cap-split {
  flex-shrink: 0;
  width: 1px;
  height: 16px;
  background: currentColor;
  opacity: 0.18;
}
.cap-ring {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-radius: 50%;
}
.cap-ring::after {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.store {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 32px;
  padding: 0 10px 0 6px;
  border-radius: 16px;
  transition: background 0.25s var(--ease), transform 0.2s var(--ease);
}
.store:hover { background: rgba(255, 255, 255, 0.6); }
.store:active { transform: scale(0.97); }
.store-pin {
  position: relative;
  flex: none;
  width: 18px;
  height: 18px;
  background: linear-gradient(160deg, #ffa24c, var(--c-primary-deep));
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg) scale(0.8);
  box-shadow: -2px 2px 6px rgba(234, 111, 11, 0.35);
}
.store-pin::after {
  content: '';
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  background: #fff;
}
.store-name {
  overflow: hidden;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.store-chev { flex: none; }

/* scroll view */
.view {
  position: relative;
  flex: 1;
  overflow-y: auto;
  scrollbar-width: none;
  padding-bottom: 108px;
}
.view::-webkit-scrollbar { display: none; }

/* hero */
.hero {
  position: relative;
  height: 400px;
  overflow: hidden;
  isolation: isolate;
}
.hero-media {
  position: absolute;
  inset: 0;
  z-index: -2;
  -webkit-mask-image: linear-gradient(90deg, transparent 22%, #000 58%), linear-gradient(180deg, transparent 12%, #000 34%);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(90deg, transparent 22%, #000 58%), linear-gradient(180deg, transparent 12%, #000 34%);
  mask-composite: intersect;
}
.hero-img {
  position: absolute;
  top: 40px;
  right: -70px;
  width: 420px;
  height: 420px;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.06) translateX(14px);
  transition: opacity 0.9s var(--ease), transform 4.5s ease-out;
  user-select: none;
}
.hero-img.on {
  opacity: 1;
  transform: none;
}
.hero-veil {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, #eef4fc 0%, rgba(238, 244, 252, 0.9) 22%, rgba(238, 244, 252, 0) 42%),
    linear-gradient(90deg, #eef4fc 0%, rgba(238, 244, 252, 0.92) 30%, rgba(238, 244, 252, 0) 62%),
    linear-gradient(0deg, #f6f9fd 0%, rgba(246, 249, 253, 0) 22%);
  pointer-events: none;
}
.hero-top {
  padding: 100px 16px 0;
}
.search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  padding: 0 16px;
  font-size: 14px;
  color: #9aa1ad;
  background: rgba(255, 255, 255, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(24, 94, 175, 0.08), inset 0 1px 0 #fff;
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  transition: background 0.2s var(--ease), box-shadow 0.2s var(--ease);
}
.search:hover {
  background: rgba(255, 255, 255, 0.86);
  box-shadow: 0 8px 24px rgba(24, 94, 175, 0.12), inset 0 1px 0 #fff;
}

.hero-copy {
  position: absolute;
  left: 20px;
  top: 176px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  max-width: 200px;
}
.hero-title {
  margin: 2px 0 0;
  font: 800 28px/1.25 var(--font-sans);
  letter-spacing: 0.04em;
  white-space: nowrap;
  color: var(--c-blue-deep);
}
.hero-title span {
  display: block;
}
.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--c-primary-deep);
}
.hero-eyebrow::before {
  content: '';
  width: 16px;
  height: 3px;
  border-radius: 2px;
  background: var(--c-primary);
}
.hero-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}
.hero-pills li {
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--c-blue-deep);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(24, 94, 175, 0.08);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.copy-enter-active,
.copy-leave-active { transition: opacity 0.4s var(--ease), transform 0.4s var(--ease); }
.copy-enter-from { opacity: 0; transform: translateY(10px); }
.copy-leave-to { opacity: 0; transform: translateY(-6px); }

.dots {
  position: absolute;
  left: 50%;
  bottom: 48px;
  display: flex;
  gap: 2px;
  transform: translateX(-50%);
}
.dot {
  display: grid;
  place-items: center;
  height: 14px;
  padding: 0 2px;
}
.dot span {
  display: block;
  width: 12px;
  height: 4px;
  border-radius: 2px;
  background: rgba(27, 34, 48, 0.14);
  transition: width 0.35s var(--ease), background 0.35s var(--ease);
}
.dot.on span {
  width: 22px;
  background: var(--c-primary);
}

.home {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 26px;
  margin-top: -30px;
  padding: 0 16px;
}

.home-top {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* announcement */
.notice {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 6px 0 8px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #fff;
  border-radius: 20px;
  box-shadow: 0 10px 26px -14px rgba(24, 94, 175, 0.22), 0 2px 6px rgba(27, 34, 48, 0.03);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.notice-tag {
  flex: none;
  padding: 3px 8px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--c-primary-deep);
  background: rgba(253, 120, 20, 0.12);
  border-radius: 10px;
}
.notice-copy {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
  color: var(--c-ink);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.notice-more {
  flex: none;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 6px 4px 6px 8px;
  font-size: 12px;
  color: #8a93a3;
  transition: color 0.2s;
}
.notice-more:hover { color: var(--c-primary-deep); }

/* categories */
.cats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 12px 4px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #fff;
  border-radius: 24px;
  box-shadow: 0 14px 36px -14px rgba(24, 94, 175, 0.22), 0 2px 6px rgba(27, 34, 48, 0.03);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.cat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 2px 0;
  border-radius: 14px;
  transition: transform 0.25s var(--ease);
}
.cat-ico {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  margin: 4px 0 2px;
  border-radius: 15px;
  background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep));
  box-shadow:
    0 0 0 4px rgba(255, 160, 67, 0.16),
    0 0 0 5px rgba(255, 160, 67, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.35),
    0 8px 16px -6px rgba(253, 120, 20, 0.5);
  transition: transform 0.35s var(--ease);
}
.cat-ico img {
  display: block;
  width: 24px;
  height: 24px;
  object-fit: contain;
}
  .cat b {
  font-size: 12px;
  font-weight: 500;
  color: var(--c-ink);
}
.cat:hover .cat-ico { transform: translateY(-3px) scale(1.04); }
.cat:active { transform: scale(0.94); }

/* sections */
.sec {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sec-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: 0.02em;
  color: var(--c-ink);
}
.sec-title::before {
  content: '';
  width: 4px;
  height: 14px;
  border-radius: 2px;
  background: linear-gradient(180deg, #ffa043, var(--c-primary-deep));
}
.sec-more {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px 0 4px 8px;
  font-size: 13px;
  color: #8a93a3;
  transition: color 0.2s, transform 0.2s var(--ease);
}
.sec-more:hover { color: var(--c-primary-deep); transform: translateX(2px); }

/* coaches */
.coach-list {
  display: flex;
  gap: 10px;
  margin: 0 -16px;
  padding: 2px 16px 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 16px;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}
.coach-list::-webkit-scrollbar { display: none; }
.coach-list { cursor: grab; }
.coach-list.dragging { cursor: grabbing; scroll-snap-type: none; user-select: none; }
.coach-list img { -webkit-user-drag: none; }
.coach {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: none;
  width: 140px;
  padding: 6px 6px 12px;
  text-align: left;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 10px 26px -12px rgba(24, 94, 175, 0.22);
  scroll-snap-align: start;
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.coach:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 30px -12px rgba(24, 94, 175, 0.3);
}
.coach:active { transform: scale(0.97); }
.avatar {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1.05;
  overflow: hidden;
  border-radius: 15px;
  background: linear-gradient(160deg, #dfeaf8, #f5f8fd);
}
.avatar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(150deg, rgba(223, 234, 248, 0.5) 0%, rgba(223, 234, 248, 0) 45%, rgba(253, 139, 39, 0.16) 100%);
  pointer-events: none;
}
.avatar-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 18%;
  transition: transform 0.5s var(--ease);
}
.coach:hover .avatar-photo { transform: scale(1.05); }
.coach-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 4px;
}
.coach-name {
  flex: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--c-ink);
}
.coach-tag {
  overflow: hidden;
  padding: 2px 7px;
  font-size: 10px;
  font-weight: 400;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--c-primary-deep);
  background: var(--c-primary-soft);
  border-radius: 999px;
}
.coach-rate {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 0 4px;
  font-size: 11px;
  color: #8a93a3;
}
.coach-rate b {
  font: 500 13px/1 var(--font-num);
  color: var(--c-ink);
}

/* services */
.svc-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.svc {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 14px 10px 10px;
  overflow: hidden;
  text-align: left;
  background:
    radial-gradient(120% 140% at 100% 100%, rgba(253, 139, 39, 0.1), rgba(253, 139, 39, 0) 55%),
    #fff;
  border-radius: 22px;
  box-shadow: 0 10px 26px -12px rgba(24, 94, 175, 0.2);
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.svc:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 30px -12px rgba(24, 94, 175, 0.28);
}
.svc:active { transform: scale(0.98); }
.svc-img {
  flex: none;
  width: 116px;
  height: 84px;
  overflow: hidden;
  border-radius: 15px;
}
.svc-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease);
}
.svc:hover .svc-img img { transform: scale(1.06); }
.svc-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  min-width: 0;
}
.svc-name {
  overflow: hidden;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--c-ink);
}
.svc-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #8a93a3;
}
.svc-time {
  display: flex;
  align-items: center;
  gap: 3px;
}
.svc-tag {
  padding: 1px 8px;
  font-size: 11px;
  font-weight: 400;
  color: var(--c-primary-deep);
  background: var(--c-primary-soft);
  border-radius: 6px;
}
.svc-price {
  font: 500 18px/1.1 var(--font-num);
  color: var(--c-primary-deep);
  }
  .svc-price small {
  margin-right: 1px;
  font-size: 12px;
}
.svc-go {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  color: #fff;
  background: linear-gradient(140deg, #ffa043, var(--c-primary) 50%, var(--c-primary-deep));
  border-radius: 50%;
  box-shadow: 0 8px 16px -6px rgba(234, 111, 11, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 0.25s var(--ease);
}
.svc:hover .svc-go { transform: translateX(2px); }

/* tabbar */
.tabbar {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 24px;
  z-index: 20;
  display: flex;
  align-items: center;
  height: 64px;
  padding: 0 6px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #fff;
  border-radius: 999px;
  box-shadow: 0 14px 34px -10px rgba(24, 94, 175, 0.24), 0 2px 6px rgba(27, 34, 48, 0.04);
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
}
.tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  flex: 1;
  height: 52px;
  font-size: 11px;
  color: #8a93a3;
  border-radius: 999px;
  transition: color 0.2s, background 0.25s var(--ease);
}
.tab:not(.on):hover { background: rgba(253, 139, 39, 0.06); }
.tab.on {
  font-weight: 700;
  color: #fff;
  background: var(--c-primary);
  box-shadow: 0 8px 16px -8px rgba(234, 111, 11, 0.6);
  }
.tab-ico {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  transition: transform 0.25s var(--ease);
}
.tab-ico img {
  display: block;
  width: 23px;
  height: 23px;
  object-fit: contain;
}
.tab.on .tab-ico img { filter: brightness(0) invert(1); }
.tab:hover .tab-ico { transform: translateY(-2px); }
.badge {
  position: absolute;
  top: -6px;
  right: -8px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  font: 700 10px/16px var(--font-num);
  color: #fff;
  text-align: center;
  background: #f0483e;
  border: 2px solid #fff;
  border-radius: 8px;
  box-sizing: content-box;
}

/* floating customer service */
.cs-fab {
  position: absolute;
  right: 10px;
  bottom: 104px;
  z-index: 19;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  background: none;
  border: 0;
  cursor: pointer;
  animation: cs-in 0.6s 0.6s var(--ease) both;
  -webkit-tap-highlight-color: transparent;
}
.cs-avatar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  transition: transform 0.25s var(--ease);
}
.cs-avatar::before {
  content: '';
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border: 3px solid #fff;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 35%, #fff3e6 0%, #ffd9b3 100%);
  box-shadow: 0 8px 20px rgba(253, 139, 39, 0.35), 0 2px 6px rgba(27, 34, 48, 0.12);
  transition: box-shadow 0.25s var(--ease);
}
.cs-avatar img {
  position: relative;
  display: block;
  height: 46px;
  width: auto;
  max-width: 46px;
  object-fit: contain;
  filter: drop-shadow(0 2px 3px rgba(27, 34, 48, 0.18));
  user-select: none;
  pointer-events: none;
}
.cs-online {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 9px;
  height: 9px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: var(--c-blue, #185eaf);
}
.cs-label {
  position: relative;
  margin-top: 4px;
  padding: 3px 8px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.04em;
  white-space: nowrap;
  color: #fff;
  background: linear-gradient(135deg, #ff9a3d, var(--c-primary));
  border: 1.5px solid #fff;
  border-radius: 999px;
  box-shadow: 0 4px 10px rgba(253, 139, 39, 0.35);
}
.cs-fab:hover .cs-avatar { transform: translateY(-3px) rotate(-4deg); }
.cs-fab:hover .cs-avatar::before {
  box-shadow: 0 12px 24px rgba(253, 139, 39, 0.45), 0 2px 6px rgba(27, 34, 48, 0.12);
}
.cs-fab:active .cs-avatar { transform: scale(0.94); }
.cs-fab:focus-visible { outline: none; }
.cs-fab:focus-visible .cs-avatar::before { box-shadow: 0 0 0 3px var(--c-primary); }
@keyframes cs-in {
  from { opacity: 0; transform: translateY(16px) scale(0.85); }
}

.home-indicator {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  z-index: 21;
  display: flex;
  justify-content: center;
  pointer-events: none;
}
.home-indicator div {
  width: 134px;
  height: 5px;
  border-radius: 3px;
  background: var(--c-ink);
}

/* entrance + scroll reveal */
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.6s var(--ease), transform 0.6s var(--ease);
}
.reveal.is-in {
  opacity: 1;
  transform: none;
}
.cats.reveal { animation: rise 0.7s 0.15s var(--ease) both; }
.cats.is-in .cat { animation: pop 0.5s calc(var(--d) + 0.25s) var(--ease) both; }
@keyframes rise {
  from { opacity: 0; transform: translateY(18px); }
}
@keyframes pop {
  from { opacity: 0; transform: translateY(10px) scale(0.9); }
}
@media (prefers-reduced-motion: reduce) {
  .cs-fab,
  .cats.reveal,
  .cats.is-in .cat { animation: none; }
  .hero-img { transition: opacity 0.3s linear; transform: none; }
}
</style>
