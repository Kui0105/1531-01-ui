<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { categories, services } from '../data.js'

const nav = inject('nav')
const cat = ref('全部')
const sort = ref('综合')
const list = computed(() => {
  const l = cat.value === '全部' ? services : services.filter((s) => s.cat === cat.value)
  if (sort.value === '价格') return [...l].sort((a, b) => a.price - b.price)
  if (sort.value === '销量') return [...l].sort((a, b) => b.sold - a.sold)
  return l
})
</script>

<template>
  <AppScreen :back="false" tab="serviceList">
    <template #left>
      <h1 class="page-h">服务</h1>
    </template>

    <div class="stack-lg">
      <div class="stack">
        <div class="chips pad" role="tablist" aria-label="服务分类">
          <button v-for="c in categories" :key="c" class="chip" :class="{ on: cat === c }" role="tab" :aria-selected="cat === c" @click="cat = c">{{ c }}</button>
        </div>
        <div class="sorts pad t-13">
          <button v-for="s in ['综合', '销量', '价格']" :key="s" :class="{ on: sort === s }" @click="sort = s">{{ s }}</button>
          <button class="filter" @click="nav.toast('筛选面板')"><Icon name="filter" :size="14" />筛选</button>
        </div>
        <div class="pad stack">
          <ServiceCard v-for="(s, i) in list" :key="s.id" :s="s" class="fade-up" :style="{ '--d': `${i * 60}ms` }" />
        </div>
      </div>
    </div>
  </AppScreen>
</template>

<style scoped>
.page-h { margin: 0 0 0 8px; font-size: 20px; font-weight: 800; }
.sorts { display: flex; gap: 22px; }
.sorts button { color: #6b7383; }
.sorts button.on { font-weight: 700; color: var(--c-ink); }
.filter { display: flex; align-items: center; gap: 3px; margin-left: auto; }
</style>
