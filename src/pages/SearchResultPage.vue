<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { products, services } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const q = computed(() => route.query.q || '评估')
const tab = ref('服务')
const tabs = ['服务', '商品']

const match = (txt = '') => txt.includes(q.value)
const svc = computed(() => services.filter((s) => match(s.name) || match(s.cat) || match(s.sub) || match(s.desc)))
const prods = computed(() => products.filter((p) => match(p.name) || match(p.sub) || match(p.cat) || match(p.subCat)))
const count = computed(() => (tab.value === '服务' ? svc.value.length : prods.value.length))
</script>

<template>
  <AppScreen bg="plain">
    <template #left>
      <div class="bar">
        <button class="back-b" aria-label="返回" @click="nav.back()"><Icon name="back" :size="20" :stroke="2.2" /></button>
        <button class="search-box grow" @click="nav.back()">
          <Icon name="search" :size="16" />
          <span class="kw ellipsis">{{ q }}</span>
          <Icon name="close" :size="14" class="muted" />
        </button>
      </div>
    </template>

    <div class="seg res-seg" role="tablist" aria-label="搜索结果类型">
      <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" role="tab" :aria-selected="tab === t" @click="tab = t">{{ t }}</button>
    </div>

    <div class="pad stack res">
      <p class="t-12 muted">为您找到与「<b class="t-orange">{{ q }}</b>」相关的 {{ count }} 个{{ tab }}</p>

      <template v-if="tab === '服务'">
        <ServiceCard v-for="(s, i) in svc" :key="s.id" :s="s" class="fade-up" :style="{ '--d': `${i * 60}ms` }" />
      </template>

      <div v-else-if="prods.length" class="grid">
        <button v-for="p in prods" :key="p.id" class="prod card" @click="nav.go('productDetail', { id: p.id })">
          <span class="thumb"><img :src="p.img" :alt="p.name" /></span>
          <b class="t-13 ellipsis">{{ p.name }}</b>
          <span class="price"><small>¥</small>{{ p.price }}</span>
        </button>
      </div>

      <div v-if="!count" class="empty">
        <Icon name="search" :size="28" />
        <p class="t-13 muted">暂无相关{{ tab }}，换个关键词试试</p>
      </div>
      <p v-else class="end t-12 muted">— 没有更多了 —</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.bar { display: flex; align-items: center; gap: 4px; width: 100%; }
.back-b { display: grid; place-items: center; flex: none; width: 32px; height: 34px; }
.bar .search-box { height: 34px; box-shadow: none; background: #fff; }
.kw { flex: 1; color: var(--c-ink); text-align: left; }
.res-seg { gap: 0; margin-top: -6px; }
.res-seg button { flex: 1; text-align: center; }
.res { padding-top: 8px; }
.res > p { margin: 0; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.prod { display: flex; flex-direction: column; gap: 6px; padding: 8px 8px 12px; text-align: left; }
.prod .thumb { aspect-ratio: 1; }
.empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 48px 0; color: #b0b6c0; }
.empty p { margin: 0; }
.end { text-align: center; }
</style>
