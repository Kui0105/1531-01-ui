<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { products } from '../data.js'

const nav = inject('nav')
const items = ref([
  { p: products[0], spec: '标准款 33cm', qty: 1, on: true },
  { p: products[1], spec: '香草味 450g', qty: 2, on: true },
  { p: products[2], spec: '三件套', qty: 1, on: false },
])
const editing = ref(false)
const allOn = computed(() => items.value.every((i) => i.on))
const total = computed(() => items.value.filter((i) => i.on).reduce((s, i) => s + i.p.price * i.qty, 0))
const count = computed(() => items.value.filter((i) => i.on).reduce((s, i) => s + i.qty, 0))
const toggleAll = () => {
  const v = !allOn.value
  items.value.forEach((i) => (i.on = v))
}
const checkout = () => {
  const selected = items.value.filter((i) => i.on).map((i) => `${i.p.id}|${i.qty}|${i.spec}`).join(';')
  nav.go('orderConfirm', { items: selected })
}
</script>

<template>
  <AppScreen title="购物车" bg="plain">
    <div class="pad stack">
      <div class="between">
        <span class="t-13 muted">共 {{ items.length }} 件商品</span>
        <button class="t-13 t-blue" @click="editing = !editing">{{ editing ? '完成' : '管理' }}</button>
      </div>

      <section class="card">
        <div class="shop between">
          <span class="row t-14"><b>了凡乐享官方店</b><span class="tag tag-blue">自营</span></span>
          <span class="t-12 t-orange">满 299 包邮</span>
        </div>
        <div v-for="it in items" :key="it.p.id" class="it">
          <button class="check" :class="{ on: it.on }" role="checkbox" :aria-checked="it.on" :aria-label="`选择${it.p.name}`" @click="it.on = !it.on">
            <Icon name="check" :size="13" :stroke="3" />
          </button>
          <button class="thumb it-img" @click="nav.go('productDetail', { id: it.p.id })"><img :src="it.p.img" :alt="it.p.name" /></button>
          <div class="grow it-body">
            <b class="t-14 ellipsis">{{ it.p.name }}</b>
            <span class="spec t-12">{{ it.spec }}<Icon name="down" :size="12" /></span>
            <span class="between">
              <span class="price"><small>¥</small>{{ it.p.price }}</span>
              <span class="stepper">
                <button aria-label="减少" :disabled="it.qty <= 1" @click="it.qty--"><Icon name="minus" :size="12" :stroke="2.4" /></button>
                <b class="num">{{ it.qty }}</b>
                <button aria-label="增加" @click="it.qty++"><Icon name="plus" :size="12" :stroke="2.4" /></button>
              </span>
            </span>
          </div>
        </div>
      </section>

      <section class="coupon card">
        <Icon name="ticket" :size="18" class="t-orange" />
        <span class="grow t-13">已享会员 9 折，再买 <b class="t-orange num">¥32</b> 可用满减券</span>
        <button class="t-12 muted row" style="gap: 2px" @click="nav.go('products')">去凑单<Icon name="right" :size="12" /></button>
      </section>
    </div>

    <template #footer>
      <button class="row t-13" @click="toggleAll">
        <span class="check" :class="{ on: allOn }"><Icon name="check" :size="13" :stroke="3" /></span>全选
      </button>
      <span class="grow total">
        <template v-if="!editing">
          <span class="t-13">合计</span>
          <span class="price"><small>¥</small>{{ total }}</span>
        </template>
      </span>
      <button v-if="editing" class="btn btn-line" @click="nav.toast('已删除所选商品')">删除</button>
      <button v-else class="btn btn-primary" :disabled="!count" @click="checkout">结算 ({{ count }})</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.shop { padding: 14px 14px 4px; }
.it { display: flex; align-items: center; gap: 10px; padding: 12px 14px; }
.it-img { width: 84px; height: 84px; }
.it-body { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.it-body .between { width: 100%; }
.spec { display: inline-flex; align-items: center; gap: 2px; padding: 2px 8px; color: #6b7383; background: #f2f4f7; border-radius: 6px; }
.stepper { display: flex; align-items: center; gap: 2px; padding: 2px; background: #f2f4f7; border-radius: 999px; }
.stepper button { display: grid; place-items: center; width: 22px; height: 22px; background: #fff; border-radius: 50%; }
.stepper button:disabled { opacity: 0.4; }
.stepper b { min-width: 22px; font-size: 13px; text-align: center; }
.coupon { display: flex; align-items: center; gap: 8px; padding: 12px 14px; background: linear-gradient(110deg, #fff4ea, #fff 70%); }
.total { display: flex; align-items: baseline; justify-content: flex-end; gap: 4px; }
.total .price { font-size: 22px; }
</style>
