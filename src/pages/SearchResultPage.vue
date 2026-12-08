<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { coaches, products, services } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const q = computed(() => route.query.q || '评估')
const tab = ref('服务')
const tabs = ['服务', '康复师', '商品']

const match = (txt) => txt.includes(q.value)
const svc = computed(() => {
  const m = services.filter((s) => match(s.name) || match(s.cat))
  return m.length ? m : services.slice(0, 3)
})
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

    <div class="seg-wrap">
      <div class="seg" role="tablist">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" role="tab" :aria-selected="tab === t" @click="tab = t">{{ t }}</button>
      </div>
    </div>

    <div class="pad stack res">
      <p class="t-12 muted">为您找到与「<b class="t-orange">{{ q }}</b>」相关的结果</p>

      <template v-if="tab === '服务'">
        <ServiceCard v-for="(s, i) in svc" :key="s.id" :s="s" class="fade-up" :style="{ '--d': `${i * 60}ms` }" />
      </template>

      <template v-else-if="tab === '康复师'">
        <button v-for="c in coaches" :key="c.id" class="coach card" @click="nav.go('coach', { id: c.id })">
          <span class="avatar-round"><img :src="c.img" :alt="c.name" /></span>
          <span class="grow">
            <span class="row"><b>{{ c.name }}</b><span class="tag tag-pill">{{ c.title }}</span></span>
            <span class="t-12 muted" style="display: block; margin: 4px 0 6px">从业 {{ c.years }} 年 · 服务 {{ c.served }} 人次</span>
            <span class="row"><span v-for="k in c.skills" :key="k" class="tag tag-blue">{{ k }}</span></span>
          </span>
        </button>
      </template>

      <div v-else class="grid">
        <button v-for="p in products" :key="p.id" class="prod card" @click="nav.go('productDetail', { id: p.id })">
          <span class="thumb"><img :src="p.img" :alt="p.name" /></span>
          <b class="t-13 ellipsis">{{ p.name }}</b>
          <span class="price"><small>¥</small>{{ p.price }}</span>
        </button>
      </div>

      <p class="end t-12 muted">— 没有更多了 —</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.bar { display: flex; align-items: center; gap: 4px; width: 100%; }
.back-b { display: grid; place-items: center; flex: none; width: 32px; height: 34px; }
.bar .search-box { height: 34px; box-shadow: none; background: #fff; }
.kw { flex: 1; color: var(--c-ink); text-align: left; }
.seg-wrap { margin-top: -6px; background: #fff; }
.res { padding-top: 12px; }
.res > p { margin: 0; }
.coach { display: flex; gap: 12px; padding: 14px; text-align: left; }
.coach .avatar-round { width: 64px; height: 64px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.prod { display: flex; flex-direction: column; gap: 6px; padding: 8px 8px 12px; text-align: left; }
.prod .thumb { aspect-ratio: 1; }
.end { text-align: center; }
</style>
