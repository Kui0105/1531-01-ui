<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const emit = defineEmits(['navigate', 'toast'])

const banners = [
  { src: '/assets/banner-hero.png', alt: '首页康复服务 1/3', kicker: 'PROFESSIONAL REHAB', title: '一对一专业康复评估', sub: '体态 · 关节 · 肌力全面检测' },
  { src: '/assets/banner-plan.png', alt: '首页康复服务 2/3', kicker: 'PERSONAL PLAN', title: '定制专属康复方案', sub: '康复师全程跟进训练进度' },
  { src: '/assets/banner-training.png', alt: '首页康复服务 3/3', kicker: 'TRAINING', title: '科学训练 回归运动', sub: '从疼痛管理到功能重建' },
]

const categories = [
  { v: '运动放松', sub: '筋膜舒缓', icon: 'relax' },
  { v: '运动康复', sub: '损伤修复', icon: 'rehab' },
  { v: '运动脑科学', sub: '专注提升', icon: 'brain' },
  { v: '运动营养', sub: '膳食规划', icon: 'nutrition' },
]

const coaches = [
  { name: '林教练', title: '资深康复师', years: 8, rating: '4.9', reviews: 128, img: '/assets/coach-lin.png' },
  { name: '赵教练', title: '康复治疗师', years: 6, rating: '4.9', reviews: 96, img: '/assets/coach-zhao.png' },
  { name: '陈教练', title: '运动康复师', years: 7, rating: '4.8', reviews: 112, img: '/assets/coach-chen.png' },
]

const services = [
  { i: 7, name: '膝关节运动康复', desc: '评估 + 手法 + 功能训练', time: '50分钟', tag: '到店康复', price: '328', sold: '1.2k', img: '/assets/service-knee.png' },
  { i: 8, name: '颈肩腰放松疗程', desc: '久坐人群深层放松', time: '45分钟', tag: '到店康复', price: '268', sold: '986', img: '/assets/service-back.png' },
]

const tabs = [
  { go: 'home', label: '首页', icon: 'home' },
  { go: 'serviceList', label: '服务', icon: 'service' },
  { go: 'products', label: '商城', icon: 'mall' },
  { go: 'messages', label: '消息', icon: 'message', badge: 3 },
  { go: 'my', label: '我的', icon: 'my' },
]

const slides = computed(() => [banners[banners.length - 1], ...banners, banners[0]])
const pos = ref(1)
const animate = ref(true)
const active = computed(() => (pos.value - 1 + banners.length) % banners.length)
let timer

function goTo(index) {
  animate.value = true
  pos.value = index + 1
  restart()
}

function next() {
  animate.value = true
  pos.value += 1
}

function onTrackEnd() {
  if (pos.value === slides.value.length - 1) {
    animate.value = false
    pos.value = 1
  } else if (pos.value === 0) {
    animate.value = false
    pos.value = banners.length
  }
}

function pause() {
  clearInterval(timer)
}

function restart() {
  clearInterval(timer)
  timer = setInterval(next, 4000)
}

let touchX = 0
function onTouchStart(e) {
  touchX = e.touches[0].clientX
  clearInterval(timer)
}
function onTouchEnd(e) {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 40) {
    animate.value = true
    pos.value += dx < 0 ? 1 : -1
  }
  restart()
}

const scroller = ref(null)
const scrolled = ref(false)
function onScroll() {
  scrolled.value = scroller.value.scrollTop > 8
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
  emit('toast', `已选择 ${v}`)
  emit('navigate', 'serviceList')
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
        <span class="store-pin">
          <img :src="`/assets/icons/icon-pin-${scrolled ? 'ink' : 'white'}.png`" alt="" class="ico-14" />
        </span>
        <span class="store-name">静安运动康复中心</span>
        <img :src="`/assets/icons/icon-chevdown-${scrolled ? 'ink' : 'white'}.png`" alt="" class="ico-12 store-chev" />
      </button>
      <div class="capsule" aria-label="微信小程序菜单与关闭">
        <span class="cap-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="cap-split"></span>
        <span class="cap-ring"></span>
      </div>
    </div>

    <div id="view" ref="scroller" class="view" @scroll.passive="onScroll">
      <div class="hero-bg" aria-hidden="true"></div>

      <div class="home">
        <div class="topbar reveal is-in">
          <button class="search" data-go="search" aria-label="搜索服务" @click="emit('navigate', 'search')">
            <img src="/assets/icons/icon-search-gray.png" alt="" class="ico-16" />
            <span>搜索服务</span>
  </button>
  </div>

        <div class="carousel reveal is-in" data-carousel="home" role="region" aria-label="首页康复服务轮播图" @touchstart.passive="onTouchStart" @touchend="onTouchEnd" @mouseenter="pause" @mouseleave="restart">
          <div
            id="homeCarouselTrack"
            class="track"
            :class="{ animate }"
            :style="{ transform: `translateX(-${pos * 100}%)` }"
            @transitionend="onTrackEnd"
          >
            <img
              v-for="(b, i) in slides"
              :key="i"
              :src="b.src"
              :alt="b.alt"
              :aria-hidden="i === 0 || i === slides.length - 1 ? 'true' : undefined"
              draggable="false"
              class="slide"
              :class="{ current: i === pos }"
            />
          </div>
          <div class="carousel-shade" aria-hidden="true"></div>
          <Transition name="cap" mode="out-in">
            <div :key="active" class="caption">
              <span class="caption-kicker">{{ banners[active].kicker }}</span>
              <strong class="caption-title">{{ banners[active].title }}</strong>
              <span class="caption-sub">{{ banners[active].sub }}</span>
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
        </div>

        <div class="notice reveal">
          <span class="notice-tag">
            <img src="/assets/icons/icon-notice-orange.png" alt="" class="ico-14" />
            平台公告
          </span>
          <span class="notice-text">科学康复，从专业评估开始</span>
          <button class="notice-more" data-go="announcements" @click="emit('navigate', 'announcements')">更多<span aria-hidden="true"> ›</span></button>
        </div>

        <div class="cats reveal" role="group" aria-label="运动康复服务分类">
          <button
            v-for="(c, i) in categories"
            :key="c.v"
            class="cat"
            :style="{ '--d': `${i * 60}ms` }"
            data-act="serviceCategory"
            :data-v="c.v"
            @click="onCategory(c.v)"
          >
            <span class="cat-ico">
              <img :src="`/assets/icons/icon-${c.icon}-white.png`" alt="" />
            </span>
            <b>{{ c.v }}</b>
            <small>{{ c.sub }}</small>
          </button>
        </div>

        <section class="sec reveal" aria-labelledby="sec-coach">
          <div class="sec-head">
            <div class="sec-titles">
              <h2 id="sec-coach" class="sec-title">推荐康复师</h2>
              <p class="sec-sub">持证上岗 · 一对一专属服务</p>
            </div>
            <button class="sec-more" @click="emit('navigate', 'coach')">全部<span aria-hidden="true">›</span></button>
          </div>
          <div class="coach-list">
            <button
              v-for="(c, i) in coaches"
              :key="c.name"
              class="coach"
              data-act="coach"
              :data-i="i"
              :aria-label="`查看${c.name}详情`"
              @click="emit('navigate', 'coach')"
            >
              <span class="avatar">
                <img :src="c.img" :alt="`${c.name}头像`" class="avatar-photo" />
                <span class="avatar-badge">
                  <img src="/assets/icons/icon-award-blue.png" alt="" />
                </span>
                <span class="avatar-info">
                  <b class="coach-name">{{ c.name }}</b>
                  <span class="coach-tag">{{ c.title }}</span>
                </span>
              </span>
              <span class="coach-stats">
                <span class="stat">
                  <b>{{ c.rating }}</b>
                  <small>评分</small>
                </span>
                <span class="stat">
                  <b>{{ c.years }}<i>年</i></b>
                  <small>从业</small>
                </span>
                <span class="stat">
                  <b>{{ c.reviews }}</b>
                  <small>评价</small>
                </span>
              </span>
            </button>
          </div>
        </section>

        <section class="sec reveal" aria-labelledby="sec-service">
          <div class="sec-head">
            <div class="sec-titles">
              <h2 id="sec-service" class="sec-title">热门服务</h2>
              <p class="sec-sub">本店近 30 天最受欢迎</p>
            </div>
            <button class="sec-more" @click="emit('navigate', 'serviceList')">全部<span aria-hidden="true">›</span></button>
          </div>
          <div class="svc-list">
            <button
              v-for="s in services"
              :key="s.i"
              class="svc"
              data-act="service"
              :data-i="s.i"
              :aria-label="`查看${s.name}详情`"
              @click="emit('navigate', 'serviceDetail')"
            >
              <span class="svc-img">
                <img :src="s.img" :alt="s.name" />
                <span class="svc-tag">{{ s.tag }}</span>
              </span>
              <span class="svc-body">
                <span class="svc-head">
                  <strong class="svc-name">{{ s.name }}</strong>
                  <span class="svc-desc">{{ s.desc }}</span>
                </span>
                <span class="svc-meta">
                  <span class="svc-time">
                    <img src="/assets/icons/icon-clock-gray.png" alt="" class="ico-12" />
                    {{ s.time }}
                  </span>
                  <span class="svc-dot" aria-hidden="true"></span>
                  <span>已约 {{ s.sold }}</span>
                </span>
                <span class="svc-foot">
                  <span class="svc-price"><small>¥</small>{{ s.price }}<em>起</em></span>
                  <span class="svc-cta">预约</span>
                </span>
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

    <div id="tabbar" class="tabbar">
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
          <img :src="`/assets/icons/icon-${t.icon}-${t.go === 'home' ? 'white' : 'gray'}.png`" alt="" />
          <span v-if="t.badge" class="badge" :aria-label="`${t.badge} 条未读消息`">{{ t.badge }}</span>
        </span>
        <span>{{ t.label }}</span>
      </button>
    </div>
    <div class="home-indicator" aria-hidden="true"><div></div></div>
  </div>
</template>

<style scoped>
.screen {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--c-bg);
}

.ico-12 { width: 12px; height: 12px; }
.ico-14 { width: 14px; height: 14px; }
.ico-16 { width: 16px; height: 16px; }

/* status + wx bar */
.status,
.wxbar {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 20;
  transition: background 0.3s var(--ease), box-shadow 0.3s var(--ease);
}
.status {
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 47px;
  padding: 14px 30px 0 34px;
  color: #fff;
}
.status.solid,
.wxbar.solid {
  background: rgba(255, 255, 255, 0.94);
  color: var(--c-ink);
  backdrop-filter: blur(14px);
}
.wxbar.solid {
  box-shadow: 0 1px 0 var(--c-line);
}
.status-time {
  font: 600 15px/1 var(--font-num);
}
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
  opacity: 0.95;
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
  color: #fff;
}
.capsule {
  position: absolute;
  right: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.18);
}
.wxbar.solid .capsule {
  border-color: var(--c-line);
  background: #fff;
}
.cap-dots {
  display: flex;
  gap: 3px;
}
.cap-dots i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
}
.cap-dots i:nth-child(2) { width: 5px; height: 5px; }
.cap-split {
  width: 1px;
  height: 16px;
  background: currentColor;
  opacity: 0.3;
}
.cap-ring {
  width: 15px;
  height: 15px;
  border: 2px solid currentColor;
  border-radius: 50%;
  box-shadow: inset 0 0 0 2.5px transparent;
  position: relative;
}
.cap-ring::after {
  content: '';
  position: absolute;
  inset: 2.5px;
  border-radius: 50%;
  background: currentColor;
}

/* scroll view */
.view {
  position: relative;
  flex: 1;
  overflow-y: auto;
  scrollbar-width: none;
  padding-bottom: 104px;
}
.view::-webkit-scrollbar { display: none; }

.hero-bg {
  position: absolute;
  inset: 0 0 auto;
  height: 380px;
  overflow: hidden;
  background: linear-gradient(
    180deg,
    var(--c-primary-deep) 0%,
    var(--c-primary) 34%,
    #ffb877 58%,
    #fde3cb 78%,
    var(--c-bg) 100%
  );
}
.hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.07) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: linear-gradient(180deg, #000 0%, transparent 70%);
  -webkit-mask-image: linear-gradient(180deg, #000 0%, transparent 70%);
}

.home {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 100px 16px 0;
}

/* topbar */
.topbar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  }
.store {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;
  height: 32px;
  padding: 0 10px 0 4px;
  color: #fff;
  border-radius: 16px;
  transition: background 0.25s var(--ease), color 0.25s var(--ease), transform 0.2s var(--ease);
}
.store:hover { background: rgba(255, 255, 255, 0.16); }
.store:active { transform: scale(0.97); }
.store-pin {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.35);
  transition: background 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.store-name {
  overflow: hidden;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-overflow: ellipsis;
  text-shadow: 0 1px 2px rgba(150, 60, 0, 0.25);
}
.store-chev {
  flex: none;
  opacity: 0.9;
  transition: transform 0.25s var(--ease);
}
.store:hover .store-chev { transform: translateY(1px); }
.wxbar.solid .store { color: var(--c-ink); }
.wxbar.solid .store:hover { background: var(--c-primary-soft); }
.wxbar.solid .store-pin {
  background: var(--c-primary-soft);
  box-shadow: none;
}
.wxbar.solid .store-name { text-shadow: none; }
.search {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  height: 40px;
  padding: 0 16px;
  font-size: 14px;
  color: var(--c-gray);
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 20px;
  box-shadow: 0 6px 16px rgba(180, 80, 0, 0.14);
  transition: background 0.2s var(--ease), box-shadow 0.2s var(--ease);
}
.search:hover {
  background: #fff;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.45);
}

/* carousel */
.carousel {
  position: relative;
  z-index: 2;
  overflow: hidden;
  aspect-ratio: 343 / 180;
  border-radius: 22px;
  box-shadow: 0 18px 36px -12px rgba(150, 60, 0, 0.38);
  isolation: isolate;
}
.track {
  display: flex;
  height: 100%;
}
.track.animate {
  transition: transform 0.6s var(--ease);
}
.slide {
  flex: none;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  transform: scale(1.06);
  transition: transform 4s ease-out;
}
.slide.current {
  transform: scale(1);
}
.carousel-shade {
  position: absolute;
  inset: auto 0 0;
  height: 70%;
  background: linear-gradient(to top, rgba(20, 24, 34, 0.72) 0%, rgba(20, 24, 34, 0.25) 55%, transparent);
  pointer-events: none;
}
.caption {
  position: absolute;
  left: 16px;
  right: 90px;
  bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: #fff;
  pointer-events: none;
}
.caption-kicker {
  font: 600 10px/1 var(--font-num);
  letter-spacing: 0.18em;
  color: #ffc58f;
}
.caption-title {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.02em;
}
.caption-sub {
  font-size: 12px;
  line-height: 1.4;
  opacity: 0.82;
}
.cap-enter-active,
.cap-leave-active { transition: opacity 0.35s var(--ease), transform 0.35s var(--ease); }
.cap-enter-from { opacity: 0; transform: translateY(8px); }
.cap-leave-to { opacity: 0; transform: translateY(-4px); }
.dots {
  position: absolute;
  right: 14px;
  bottom: 16px;
  display: flex;
  gap: 2px;
}
.dot {
  display: grid;
  place-items: center;
  height: 12px;
  padding: 0 2px;
}
.dot span {
  display: block;
  width: 5px;
  height: 5px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.45);
  transition: width 0.35s var(--ease), background 0.35s var(--ease);
}
.dot.on span {
  width: 16px;
  background: #fff;
}

/* notice */
.notice {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 42px;
  padding: 0 8px 0 14px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 21px;
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(12px);
}
.notice-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
  padding-right: 10px;
  font-size: 12px;
  font-weight: 700;
  color: var(--c-primary-deep);
  border-right: 1px solid var(--c-line);
}
.notice-text {
  flex: 1;
  overflow: hidden;
  font-size: 13px;
  color: var(--c-ink);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.notice-more {
  flex: none;
  padding: 6px 4px;
  font-size: 12px;
  color: var(--c-gray);
  transition: color 0.2s;
}
.notice-more:hover { color: var(--c-primary); }

/* categories */
.cats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  padding: 18px 6px 16px;
  background: var(--c-card);
  border-radius: 22px;
  box-shadow: var(--shadow-card);
}
.cat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 2px 0;
  border-radius: 12px;
  transition: transform 0.25s var(--ease);
}
.cat b {
  margin-top: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--c-ink);
}
.cat small {
  font-size: 10px;
  color: var(--c-gray);
}
.cat-ico {
  position: relative;
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 16px;
  background: linear-gradient(150deg, #ffa552 0%, var(--c-primary) 45%, var(--c-primary-deep) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.4),
    0 6px 14px -4px rgba(234, 111, 11, 0.55);
  transition: transform 0.3s var(--ease), box-shadow 0.3s var(--ease);
}
.cat-ico::before {
  content: '';
  position: absolute;
  inset: -5px;
  border-radius: 21px;
  border: 1px solid rgba(253, 139, 39, 0.18);
  background: var(--c-primary-soft);
  z-index: -1;
}
.cat-ico img {
  position: relative;
  width: 26px;
  height: 26px;
  transition: transform 0.3s var(--ease);
}
.cat:hover .cat-ico {
  transform: translateY(-3px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 10px 18px -4px rgba(234, 111, 11, 0.6);
}
.cat:hover .cat-ico img { transform: scale(1.08); }
.cat:active { transform: scale(0.94); }

/* sections */
.sec {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 8px;
}
.sec-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 0 2px;
}
.sec-titles {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sec-title {
  margin: 0;
  font-size: 19px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: 0.01em;
  color: var(--c-ink);
}
.sec-sub {
  margin: 0;
  font-size: 12px;
  color: var(--c-gray);
}
.sec-more {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 26px;
  padding: 0 10px 0 12px;
  font-size: 12px;
  font-weight: 600;
  color: var(--c-ink);
  background: var(--c-card);
  border-radius: 13px;
  box-shadow: var(--shadow-card);
  transition: color 0.2s, transform 0.2s var(--ease);
}
.sec-more span { font-size: 14px; line-height: 1; }
.sec-more:hover { color: var(--c-primary-deep); transform: translateX(2px); }

/* coaches */
.coach-list {
  display: flex;
  gap: 12px;
  margin: 0 -16px;
  padding: 4px 16px 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 16px;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.coach-list::-webkit-scrollbar { display: none; }
.coach {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: none;
  width: 148px;
  padding: 6px 6px 12px;
  text-align: left;
  background: var(--c-card);
  border-radius: 20px;
  box-shadow: var(--shadow-card);
  scroll-snap-align: start;
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.coach:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lift);
}
.coach:active { transform: scale(0.97); }
.avatar {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(160deg, var(--c-primary-soft), #fff 70%);
}
.avatar::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 55%;
  background: linear-gradient(to top, rgba(20, 24, 34, 0.78), rgba(20, 24, 34, 0.2) 60%, transparent);
  pointer-events: none;
}
.avatar-info {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}
.avatar-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  transition: transform 0.5s var(--ease);
}
.coach:hover .avatar-photo { transform: scale(1.05); }
.avatar-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  background: rgba(255, 255, 255, 0.92);
  border-radius: 50%;
  box-shadow: 0 2px 6px rgba(24, 94, 175, 0.2);
}
.avatar-badge img {
  width: 14px;
  height: 14px;
}
.coach-name {
  font-size: 17px;
  font-weight: 800;
  line-height: 1.2;
  color: #fff;
  letter-spacing: 0.02em;
}
.coach-tag {
  padding: 2px 8px;
  font-size: 10px;
  font-weight: 600;
  color: #fff;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  backdrop-filter: blur(6px);
}
.coach-stats {
  display: flex;
  padding: 2px 0 0;
}
.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex: 1;
}
.stat + .stat { border-left: 1px solid var(--c-line); }
.stat b {
  font: 700 16px/1 var(--font-num);
  color: var(--c-ink);
}
.stat:first-child b { color: var(--c-primary-deep); }
.stat b i {
  margin-left: 1px;
  font-size: 10px;
  font-style: normal;
  font-weight: 600;
}
.stat small {
  font-size: 10px;
  color: var(--c-gray);
}

/* services */
.svc-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.svc {
  position: relative;
  display: flex;
  gap: 12px;
  width: 100%;
  padding: 10px;
  text-align: left;
  background: var(--c-card);
  border-radius: 20px;
  box-shadow: var(--shadow-card);
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.svc:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lift);
}
.svc:active { transform: scale(0.98); }
.svc-img {
  position: relative;
  flex: none;
  width: 104px;
  height: 104px;
  overflow: hidden;
  border-radius: 14px;
}
.svc-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease);
}
.svc:hover .svc-img img { transform: scale(1.08); }
.svc-body {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  min-width: 0;
  padding: 2px 0;
}
.svc-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.svc-name {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--c-ink);
}
.svc-desc {
  overflow: hidden;
  font-size: 12px;
  color: var(--c-gray);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.svc-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--c-gray);
}
.svc-time {
  display: flex;
  align-items: center;
  gap: 3px;
}
.svc-dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.5;
}
.svc-tag {
  position: absolute;
  top: 6px;
  left: 6px;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #fff;
  background: rgba(20, 24, 34, 0.55);
  border-radius: 6px;
  backdrop-filter: blur(6px);
}
.svc-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}
.svc-price {
  font: 700 22px/1 var(--font-num);
  color: var(--c-primary-deep);
}
.svc-price small {
  margin-right: 1px;
  font-size: 13px;
}
.svc-price em {
  margin-left: 2px;
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
  color: var(--c-gray);
}
.svc-cta {
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, var(--c-primary), var(--c-primary-deep));
  border-radius: 999px;
  box-shadow: 0 6px 14px -4px rgba(234, 111, 11, 0.6);
  transition: transform 0.25s var(--ease);
}
.svc:hover .svc-cta { transform: translateX(-2px); }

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
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(255, 255, 255, 0.52));
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 999px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 12px 30px rgba(27, 34, 48, 0.14),
    0 2px 6px rgba(27, 34, 48, 0.06);
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
}
.tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  flex: 1;
  height: 52px;
  font-size: 10px;
  color: var(--c-gray);
  border-radius: 999px;
  transition: color 0.2s, background 0.25s var(--ease);
}
.tab:not(.on):hover { background: rgba(253, 139, 39, 0.08); }
.tab.on {
  font-weight: 700;
  color: var(--c-primary-deep);
}
.tab-ico {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  line-height: 0;
  border-radius: 50%;
  transition: background 0.25s var(--ease), transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.tab-ico img {
  display: block;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  margin: 0;
  object-fit: contain;
}
.tab.on .tab-ico {
  background: linear-gradient(150deg, #ffa04a, var(--c-primary) 50%, var(--c-primary-deep));
  box-shadow: 0 4px 10px rgba(253, 139, 39, 0.4);
}
.tab.on .tab-ico img {
  width: 18px;
  height: 18px;
}
.tab:hover .tab-ico { transform: translateY(-2px); }
.badge {
  position: absolute;
  top: -3px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  font: 700 10px/16px var(--font-num);
  color: #fff;
  text-align: center;
  background: var(--c-primary);
  border: 2px solid #fff;
  border-radius: 8px;
  box-sizing: content-box;
}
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
  align-items: flex-end;
  justify-content: center;
  width: 64px;
  height: 86px;
  transition: transform 0.25s var(--ease);
}
.cs-avatar::before {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 60px;
  height: 60px;
  transform: translateX(-50%);
  border: 3px solid #fff;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 35%, #fff3e6 0%, #ffd9b3 100%);
  box-shadow: 0 8px 20px rgba(253, 139, 39, 0.35), 0 2px 6px rgba(27, 34, 48, 0.12);
  transition: box-shadow 0.25s var(--ease);
}
.cs-avatar img {
  position: relative;
  display: block;
  height: 82px;
  width: auto;
  max-width: none;
  margin-bottom: 4px;
  object-fit: contain;
  filter: drop-shadow(0 2px 3px rgba(27, 34, 48, 0.18));
  user-select: none;
  pointer-events: none;
}
.cs-online {
  position: absolute;
  top: 30px;
  right: 4px;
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
@media (prefers-reduced-motion: reduce) {
  .cs-fab { animation: none; }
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

/* scroll reveal */
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.6s var(--ease), transform 0.6s var(--ease);
}
.reveal.is-in {
  opacity: 1;
  transform: none;
}
.topbar.reveal { animation: rise 0.6s var(--ease) both; }
.carousel.reveal { animation: rise 0.7s 0.08s var(--ease) both; }
@keyframes rise {
  from { opacity: 0; transform: translateY(18px); }
}
.cats.is-in .cat { animation: pop 0.5s var(--d) var(--ease) both; }
@keyframes pop {
  from { opacity: 0; transform: translateY(10px) scale(0.92); }
}
</style>
