<script setup>
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { products } from '../data.js'

const nav = inject('nav')

const banners = [
  { src: '/assets/shop-banner-recovery.png', alt: '橙色泡沫轴、筋膜球与瑜伽垫', tag: '康复师甄选', title: ['运动恢复好物', '会员享 9 折'] },
  { src: '/assets/shop-banner-training.png', alt: '弹力带、护膝与壶铃摆放在训练凳上', tag: '训练季', title: ['力量训练器材', '满 199 减 30'] },
]
const active = ref(0)
let timer
const restart = () => {
  clearInterval(timer)
  timer = setInterval(() => (active.value = (active.value + 1) % banners.length), 4000)
}
const pause = () => clearInterval(timer)
const goTo = (i) => {
  active.value = (i + banners.length) % banners.length
  restart()
}
let touchX = 0
const onTouchStart = (e) => {
  touchX = e.touches[0].clientX
  clearInterval(timer)
}
const onTouchEnd = (e) => {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 40) goTo(active.value + (dx < 0 ? 1 : -1))
  else restart()
}
onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))

const catalog = [
  { name: '康复用品', subs: ['筋膜放松', '按摩工具', '护具支撑'] },
  { name: '训练器材', subs: ['力量训练'] },
  { name: '运动营养', subs: ['营养补充'] },
]
const cat = ref(catalog[0].name)
const sub = ref('全部')
const subs = computed(() => ['全部', ...catalog.find((c) => c.name === cat.value).subs])
watch(cat, () => (sub.value = '全部'))

const inCat = computed(() => products.filter((p) => p.cat === cat.value))
const list = computed(() => (sub.value === '全部' ? inCat.value : inCat.value.filter((p) => p.subCat === sub.value)))
</script>

<template>
  <AppScreen :back="false" tab="products">
    <template #left>
      <h1 class="page-h">商城</h1>
    </template>

    <div class="pad stack shop">
      <div class="row">
        <button class="search-box grow" @click="nav.go('search')">
          <Icon name="search" :size="16" />
          <span>搜索康复好物</span>
        </button>
        <button class="cart-btn" aria-label="购物车，2 件商品" @click="nav.go('cart')">
          <Icon name="cart" :size="20" />
          <span class="cart-n num">2</span>
        </button>
      </div>

      <section
        class="banner"
        aria-roledescription="carousel"
        aria-label="商城推荐"
        @mouseenter="pause"
        @mouseleave="restart"
        @touchstart.passive="onTouchStart"
        @touchend="onTouchEnd"
      >
        <div class="track" :style="{ transform: `translateX(-${active * 100}%)` }">
          <div v-for="(b, i) in banners" :key="b.src" class="slide" :aria-hidden="active !== i">
            <img :src="b.src" :alt="b.alt" />
            <div class="slide-copy">
              <span class="slide-tag">{{ b.tag }}</span>
              <b>{{ b.title[0] }}<br />{{ b.title[1] }}</b>
            </div>
          </div>
        </div>
        <div class="dots">
          <button
            v-for="(b, i) in banners"
            :key="b.src"
            :class="{ on: active === i }"
            :aria-label="`第 ${i + 1} 张，共 ${banners.length} 张`"
            :aria-current="active === i"
            @click="goTo(i)"
          />
        </div>
      </section>

      <section class="catalog">
        <div class="cat-tabs" role="tablist" aria-label="一级分类">
          <button
            v-for="c in catalog"
            :key="c.name"
            class="cat-tab"
            :class="{ on: cat === c.name }"
            role="tab"
            :aria-selected="cat === c.name"
            @click="cat = c.name"
          >
            {{ c.name }}
          </button>
        </div>
        <div class="subs" role="tablist" aria-label="二级分类">
          <button
            v-for="s in subs"
            :key="s"
            class="sub"
            :class="{ on: sub === s }"
            role="tab"
            :aria-selected="sub === s"
            @click="sub = s"
          >
            {{ s }}
          </button>
        </div>
      </section>
      <div class="list-head">
        <b class="t-14">{{ sub === '全部' ? cat : sub }}</b>
        <span class="t-12 muted">共 {{ list.length }} 件</span>
      </div>

      <div v-if="list.length" class="grid">
        <button v-for="(p, i) in list" :key="p.id" class="prod card fade-up" :style="{ '--d': `${i * 60}ms` }" @click="nav.go('productDetail', { id: p.id })">
          <span class="thumb prod-img"><img :src="p.img" :alt="p.name" /></span>
          <span class="prod-body">
            <span class="tag" :class="{ 'tag-blue': i % 2 }">{{ p.tag }}</span>
            <b class="t-14 clamp">{{ p.name }}</b>
            <span class="between">
              <span class="price"><small>¥</small>{{ p.price }}<s class="old">¥{{ p.old }}</s></span>
              <span class="add" aria-hidden="true"><Icon name="cart" :size="14" :stroke="2.2" /></span>
            </span>
            <span class="t-12 muted">已售 {{ p.sold }}</span>
          </span>
        </button>
      </div>
      <p v-else class="empty t-13 muted">当前分类暂无商品</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.page-h { margin: 0 0 0 8px; font-size: 20px; font-weight: 800; }
.shop { padding-bottom: 16px; }
.cart-btn { position: relative; display: grid; place-items: center; flex: none; width: 38px; height: 38px; background: #fff; border-radius: 50%; box-shadow: 0 6px 18px -8px rgba(24, 94, 175, 0.24); }
.cart-n { position: absolute; top: -3px; right: -3px; min-width: 16px; height: 16px; padding: 0 4px; font-size: 10px; font-weight: 700; line-height: 16px; color: #fff; background: #f0483e; border: 2px solid #fff; border-radius: 8px; box-sizing: content-box; }

.banner { position: relative; overflow: hidden; border-radius: 20px; aspect-ratio: 2 / 1; box-shadow: 0 16px 30px -18px rgba(15, 63, 122, 0.6); }
.track { display: flex; height: 100%; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
.slide { position: relative; flex: none; width: 100%; height: 100%; }
.slide img { width: 100%; height: 100%; object-fit: cover; }
.slide::after { position: absolute; inset: 0; content: ''; background: linear-gradient(90deg, rgba(12, 45, 92, 0.72) 0%, rgba(12, 45, 92, 0.25) 55%, transparent 80%); }
.slide-copy { position: absolute; top: 50%; left: 16px; z-index: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; color: #fff; transform: translateY(-50%); }
.slide-copy b { font-size: 18px; line-height: 1.35; }
.slide-tag { padding: 2px 8px; font-size: 11px; font-weight: 700; color: #fff; background: var(--c-primary); border-radius: 999px; }
.dots { position: absolute; bottom: 10px; left: 50%; z-index: 2; display: flex; gap: 5px; transform: translateX(-50%); }
.dots button { width: 6px; height: 6px; padding: 0; background: rgba(255, 255, 255, 0.55); border-radius: 3px; transition: width 0.3s, background 0.3s; }
.dots button.on { width: 16px; background: #fff; }

.catalog { display: flex; flex-direction: column; overflow: hidden; background: #fff; border-radius: 18px; box-shadow: 0 8px 22px -14px rgba(24, 94, 175, 0.28); }
.cat-tabs { display: flex; border-bottom: 1px solid #eef1f6; }
.cat-tab { position: relative; flex: 1; padding: 13px 2px 12px; font-size: 15px; color: #6b7384; white-space: nowrap; transition: color 0.2s; }
.cat-tab.on { font-weight: 800; color: var(--c-ink); }
.cat-tab.on::after { position: absolute; bottom: 0; left: 50%; width: 24px; height: 3px; content: ''; background: var(--c-primary); border-radius: 3px 3px 0 0; transform: translateX(-50%); }
.subs { display: flex; gap: 8px; padding: 12px 14px; overflow-x: auto; scrollbar-width: none; }
.subs::-webkit-scrollbar { display: none; }
.sub { flex: none; padding: 5px 14px; font-size: 13px; color: #5b6475; white-space: nowrap; background: #f4f6fa; border-radius: 999px; transition: background 0.2s, color 0.2s; }
.sub.on { font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); }
.list-head { display: flex; align-items: baseline; justify-content: space-between; padding: 0 2px; }

.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.prod { display: flex; flex-direction: column; overflow: hidden; text-align: left; }
.prod-img { aspect-ratio: 1; border-radius: 0; }
.prod-body { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 10px 12px 12px; }
.prod-body .between { width: 100%; }
.clamp { display: -webkit-box; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 1.4; }
.old { margin-left: 4px; font-size: 11px; font-weight: 400; color: #a3aab6; }
.add { display: grid; place-items: center; width: 26px; height: 26px; color: #fff; background: var(--c-primary); border-radius: 50%; }
.empty { padding: 40px 0; text-align: center; }
</style>
