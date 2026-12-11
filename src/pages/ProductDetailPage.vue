<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { products } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const p = computed(() => products.find((x) => x.id === Number(route.query.id)) || products[0])
const spec = '标准款'
const qty = ref(1)

function setQty(v) {
  const n = Math.floor(Number(v))
  qty.value = Number.isFinite(n) && n >= 1 ? Math.min(n, 99) : 1
}
</script>

<template>
  <AppScreen :title="p.name" immersive>
    <div class="cover"><img :src="p.img" :alt="p.name" /></div>

    <div class="body pad stack">
      <section class="card card-pad basic">
        <h1>{{ p.name }}</h1>
        <div class="between price-row">
          <span class="price big"><small>¥</small>{{ p.price }}<span class="price-del">¥{{ p.old }}</span></span>
          <span class="t-13 muted">已售 {{ p.sold }}</span>
        </div>
        <div class="between line no-line">
          <span class="t-14">规格</span>
          <button class="chip on-blue" aria-pressed="true">{{ spec }}</button>
        </div>
        <div class="between line no-line">
          <span class="t-14">购买数量</span>
          <span class="stepper">
            <button aria-label="减少购买数量" :disabled="qty <= 1" @click="setQty(qty - 1)"><Icon name="minus" :size="14" :stroke="2.4" /></button>
            <input
              class="num"
              type="number"
              inputmode="numeric"
              min="1"
              max="99"
              step="1"
              :value="qty"
              aria-label="购买数量"
              @change="setQty($event.target.value); $event.target.value = qty"
            />
            <button aria-label="增加购买数量" :disabled="qty >= 99" @click="setQty(qty + 1)"><Icon name="plus" :size="14" :stroke="2.4" /></button>
          </span>
        </div>
      </section>

      <h2 class="sec-title">商品详情</h2>
      <section class="card card-pad">
        <p class="t-13 muted note">适用于日常运动恢复与居家训练，请按康复师建议使用。</p>
      </section>
    </div>

    <template #footer>
      <button class="ico-btn" aria-label="首页" @click="nav.go('home')"><Icon name="home" :size="20" /><span>首页</span></button>
      <button class="ico-btn" aria-label="客服" @click="nav.go('support')"><Icon name="headset" :size="20" /><span>客服</span></button>
      <span class="pair grow">
        <button class="btn btn-blue" @click="nav.toast(`已加入购物车 × ${qty}`)">加入购物车</button>
        <button class="btn btn-primary" @click="nav.go('orderConfirm', { items: `${p.id}|${qty}|${spec}` })">立即购买</button>
      </span>
    </template>
  </AppScreen>
</template>

<style scoped>
.cover { height: 360px; background: #eef2f7; }
.cover img { width: 100%; height: 100%; object-fit: cover; }
.body { position: relative; margin-top: -30px; }
.basic { display: flex; flex-direction: column; gap: 8px; }
.basic h1 { margin: 0; font-size: 19px; font-weight: 800; text-wrap: balance; }
.basic p { margin: 0; }
.price.big { font-size: 26px; }
.line { padding-top: 10px; border-top: 1px solid #f0f2f5; }
.line.no-line { border-top: 0; }
.price-row { align-items: baseline; }
.stepper { display: flex; align-items: center; gap: 4px; padding: 3px; background: #f2f4f7; border-radius: 999px; }
.stepper button { display: grid; place-items: center; width: 28px; height: 28px; background: #fff; border-radius: 50%; box-shadow: 0 1px 3px rgba(27, 34, 48, 0.1); }
.stepper button:disabled { opacity: 0.4; }
.stepper input { width: 36px; padding: 0; font: inherit; font-weight: 700; text-align: center; background: transparent; border: 0; -moz-appearance: textfield; }
.stepper input::-webkit-outer-spin-button,
.stepper input::-webkit-inner-spin-button { margin: 0; -webkit-appearance: none; }
.note { margin: 0; line-height: 1.6; }
.ico-btn { display: flex; flex-direction: column; align-items: center; gap: 2px; width: 40px; font-size: 11px; color: #4a5262; }
.pair { display: flex; overflow: hidden; border-radius: 22px; }
.pair .btn { flex: 1; padding: 0; font-size: 14px; border-radius: 0; box-shadow: none; }
</style>
