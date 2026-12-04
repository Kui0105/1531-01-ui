<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const emit = defineEmits(['navigate', 'toast'])

const banners = [
  { src: '/assets/hero-leap.png', alt: '女子身着橙色运动背心跃起舞动', kicker: 'SPORTS REHAB', a: 'Move', b: 'Better', c: 'Live', d: 'Stronger', sub: '科学康复 · 从专业评估开始' },
  { src: '/assets/hero-run.png', alt: '男子在明亮训练馆中冲刺奔跑', kicker: 'PERFORMANCE', a: 'Run', b: 'Faster', c: 'Recover', d: 'Smarter', sub: '定制方案 · 康复师全程跟进' },
  { src: '/assets/hero-stretch.png', alt: '女子在训练馆中进行站姿拉伸', kicker: 'MOBILITY', a: 'Stretch', b: 'Deeper', c: 'Feel', d: 'Lighter', sub: '筋膜舒缓 · 告别久坐僵硬' },
]

const categories = [
  { v: '运动放松', img: '/assets/cat-relax.png' },
  { v: '运动康复', img: '/assets/cat-rehab.png' },
  { v: '运动脑科学', img: '/assets/cat-brain.png' },
  { v: '运动营养', img: '/assets/cat-nutrition.png' },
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
            <span class="hero-kicker">{{ current.kicker }}<i aria-hidden="true"></i></span>
            <h1 class="hero-title">
              <span>{{ current.a }} <em>{{ current.b }}</em></span>
              <span>{{ current.c }} <em>{{ current.d }}</em></span>
            </h1>
            <p class="hero-sub">{{ current.sub }}</p>
            <button class="hero-cta" data-go="announcements" @click="emit('navigate', 'announcements')">
              了解更多
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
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

        <section class="sec reveal" aria-labelledby="sec-coach">
          <div class="sec-head">
            <h2 id="sec-coach" class="sec-title">推荐康复师</h2>
            <button class="sec-more" @click="emit('navigate', 'coach')">更多<img src="/assets/icons/icon-chevright-gray.png" alt="" class="ico-12" /></button>
          </div>
          <div class="coach-list">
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
                <span class="avatar-go" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
                </span>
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
  </div>
</template>

<style scoped>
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
  opacity: 0.18;
}
.cap-ring {
  position: relative;
  width: 15px;
  height: 15px;
  border: 2px solid currentColor;
  border-radius: 50%;
}
.cap-ring::after {
  content: '';
  position: absolute;
  inset: 2.5px;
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
  font-weight: 700;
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
  top: 168px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-width: 210px;
}
.hero-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  font: 600 11px/1 var(--font-num);
  letter-spacing: 0.16em;
  color: var(--c-blue-deep);
}
.hero-kicker i {
  width: 36px;
  height: 2px;
  border-radius: 1px;
  background: linear-gradient(90deg, var(--c-primary), rgba(253, 139, 39, 0));
}
.hero-title {
  display: flex;
  flex-direction: column;
  margin: 2px 0 0;
  font: italic 900 29px/1.04 'Barlow', var(--font-sans);
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--c-blue-deep);
}
.hero-title em {
  font-style: italic;
  background: linear-gradient(100deg, #ffa043, var(--c-primary-deep));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  padding-right: 3px;
}
.hero-sub {
  margin: 2px 0 6px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.04em;
  color: #3a4456;
}
.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 16px 0 18px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fff;
  background: linear-gradient(135deg, #ffa043, var(--c-primary) 45%, var(--c-primary-deep));
  border-radius: 17px;
  box-shadow: 0 10px 22px -8px rgba(234, 111, 11, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.hero-cta svg { transition: transform 0.25s var(--ease); }
.hero-cta:hover { box-shadow: 0 14px 26px -8px rgba(234, 111, 11, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.35); }
.hero-cta:hover svg { transform: translateX(3px); }
.hero-cta:active { transform: scale(0.96); }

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

/* categories */
.cats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 14px 4px 14px;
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
  gap: 6px;
  padding: 2px 0;
  border-radius: 14px;
  transition: transform 0.25s var(--ease);
}
.cat-ico {
  display: block;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 58%, rgba(255, 122, 26, 0.16) 0%, rgba(255, 122, 26, 0.06) 46%, rgba(255, 255, 255, 0) 70%);
  transition: transform 0.35s var(--ease);
}
.cat-ico img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transform: scale(1.12);
  mix-blend-mode: multiply;
}
.cat b {
  font-size: 13px;
  font-weight: 600;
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
  font-size: 19px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: 0.02em;
  color: var(--c-ink);
}
.sec-title::before {
  content: '';
  width: 4px;
  height: 16px;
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
.avatar-go {
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  color: var(--c-ink);
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  box-shadow: 0 4px 10px rgba(27, 34, 48, 0.16);
  transition: transform 0.25s var(--ease), color 0.2s;
}
.coach:hover .avatar-go {
  color: var(--c-primary-deep);
  transform: translateX(2px);
}
.coach-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 4px;
}
.coach-name {
  flex: none;
  font-size: 15px;
  font-weight: 700;
  color: var(--c-ink);
}
.coach-tag {
  overflow: hidden;
  padding: 2px 7px;
  font-size: 10px;
  font-weight: 600;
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
  font: 700 13px/1 var(--font-num);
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
  font-size: 15px;
  font-weight: 700;
  line-height: 1.35;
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
  font-weight: 600;
  color: var(--c-primary-deep);
  background: var(--c-primary-soft);
  border-radius: 6px;
}
.svc-price {
  font: 700 22px/1.05 var(--font-num);
  color: var(--c-primary-deep);
}
.svc-price small {
  margin-right: 1px;
  font-size: 14px;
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
  color: var(--c-primary-deep);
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
.tab.on .tab-ico img { filter: drop-shadow(0 3px 6px rgba(253, 139, 39, 0.4)); }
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
