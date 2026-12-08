<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { products } from '../data.js'

const nav = inject('nav')
const cats = [
  { t: '筋膜放松', icon: 'activity' },
  { t: '康复器械', icon: 'shield' },
  { t: '运动营养', icon: 'apple' },
  { t: '儿童训练', icon: 'child' },
]
const cat = ref(0)
</script>

<template>
  <AppScreen :back="false" tab="products">
    <template #left>
      <h1 class="page-h">商城</h1>
    </template>

    <div class="stack-lg">
      <div class="pad stack">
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

        <div class="promo">
          <div class="promo-copy">
            <span class="tag tag-pill promo-tag">康复师甄选</span>
            <b>评估同款好物<br />会员享 9 折</b>
            <button class="btn btn-primary btn-sm" @click="nav.toast('会员权益')">立即开通</button>
          </div>
          <img src="/assets/product-roller.png" alt="" />
        </div>

        <div class="cats">
          <button v-for="(c, i) in cats" :key="c.t" class="cat" :class="{ on: cat === i }" @click="cat = i">
            <span class="cat-ico"><Icon :name="c.icon" :size="22" /></span>
            <span class="t-12">{{ c.t }}</span>
          </button>
        </div>
      </div>

      <section class="pad sec">
        <div class="sec-head">
          <h2 class="sec-title">为你推荐</h2>
          <span class="t-12 muted">基于你的评估报告</span>
        </div>
        <div class="grid">
          <button v-for="(p, i) in products" :key="p.id" class="prod card fade-up" :style="{ '--d': `${i * 60}ms` }" @click="nav.go('productDetail', { id: p.id })">
            <span class="thumb prod-img"><img :src="p.img" :alt="p.name" /></span>
            <span class="prod-body">
              <span class="tag" :class="{ 'tag-blue': i % 2 }">{{ p.tag }}</span>
              <b class="t-14 clamp">{{ p.name }}</b>
              <span class="between">
                <span class="price"><small>¥</small>{{ p.price }}</span>
                <span class="add" aria-hidden="true"><Icon name="plus" :size="14" :stroke="2.6" /></span>
              </span>
              <span class="t-12 muted">已售 {{ p.sold }}</span>
            </span>
          </button>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.page-h { margin: 0 0 0 8px; font-size: 20px; font-weight: 800; }
.cart-btn { position: relative; display: grid; place-items: center; flex: none; width: 38px; height: 38px; background: #fff; border-radius: 50%; box-shadow: 0 6px 18px -8px rgba(24, 94, 175, 0.24); }
.cart-n { position: absolute; top: -3px; right: -3px; min-width: 16px; height: 16px; padding: 0 4px; font-size: 10px; font-weight: 700; line-height: 16px; color: #fff; background: #f0483e; border: 2px solid #fff; border-radius: 8px; box-sizing: content-box; }
.promo { position: relative; display: flex; align-items: center; height: 150px; overflow: hidden; padding: 0 18px; border-radius: 22px; background: linear-gradient(120deg, var(--c-blue-deep) 0%, var(--c-blue) 60%, #3d86d6 100%); box-shadow: 0 16px 30px -16px rgba(15, 63, 122, 0.7); }
.promo-copy { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; color: #fff; }
.promo-copy b { font-size: 19px; line-height: 1.35; }
.promo-tag { color: #fff; background: rgba(255, 255, 255, 0.18); }
.promo img { position: absolute; right: -10px; top: 50%; width: 170px; height: 170px; object-fit: cover; border-radius: 50%; transform: translateY(-50%); -webkit-mask-image: radial-gradient(closest-side, #000 70%, transparent); mask-image: radial-gradient(closest-side, #000 70%, transparent); }
.cats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.cat { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: #4a5262; background: #fff; border-radius: 18px; box-shadow: 0 8px 20px -14px rgba(24, 94, 175, 0.3); }
.cat-ico { display: grid; place-items: center; width: 42px; height: 42px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 14px; transition: background 0.2s, color 0.2s; }
.cat.on { font-weight: 700; color: var(--c-ink); }
.cat.on .cat-ico { color: #fff; background: linear-gradient(150deg, #ffa043, var(--c-primary-deep)); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.prod { display: flex; flex-direction: column; overflow: hidden; text-align: left; }
.prod-img { aspect-ratio: 1; border-radius: 0; }
.prod-body { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 10px 12px 12px; }
.prod-body .between { width: 100%; }
.clamp { display: -webkit-box; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 1.4; }
.add { display: grid; place-items: center; width: 24px; height: 24px; color: #fff; background: var(--c-primary); border-radius: 50%; }
</style>
