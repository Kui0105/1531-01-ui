<script setup>
import { computed, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { categories, serviceSubCategories, services } from '../data.js'

const mainCats = categories.filter((c) => c !== '全部')
const cat = ref(mainCats[0])
const sub = ref(serviceSubCategories[0])
const list = computed(() => services.filter((s) => s.cat === cat.value && s.sub === sub.value))
const countOf = (c) => services.filter((s) => s.cat === c).length
</script>

<template>
  <AppScreen :back="false" tab="serviceList">
    <template #left>
      <h1 class="page-h">服务列表</h1>
    </template>

    <div class="layout">
      <nav class="side" aria-label="一级分类">
        <button
          v-for="c in mainCats"
          :key="c"
          class="side-item"
          :class="{ on: cat === c }"
          :aria-current="cat === c ? 'true' : undefined"
          @click="cat = c"
        >
          <span>{{ c }}</span>
          <span class="side-count">{{ countOf(c) }}</span>
        </button>
      </nav>

      <section class="main" :aria-label="`${cat}服务`">
        <div class="subs" role="tablist" aria-label="二级分类">
          <button
            v-for="s in serviceSubCategories"
            :key="s"
            class="sub"
            :class="{ on: sub === s }"
            role="tab"
            :aria-selected="sub === s"
            @click="sub = s"
          >{{ s }}</button>
        </div>
        <div class="items">
          <ServiceCard v-for="(s, i) in list" :key="`${cat}-${sub}-${s.id}`" :s="s" class="fade-up compact" :style="{ '--d': `${i * 50}ms` }" />
          <p v-if="!list.length" class="empty t-13 muted">该分类暂无服务</p>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.page-h { margin: 0 0 0 8px; font-size: 20px; font-weight: 800; }
.layout { display: flex; align-items: flex-start; gap: 10px; padding: 0 12px 0 0; }
.side {
  position: sticky;
  top: 0;
  display: flex;
  flex: none;
  flex-direction: column;
  width: 86px;
  padding: 6px 0;
  background: #fff;
  border-radius: 0 20px 20px 0;
  box-shadow: 0 10px 26px -16px rgba(24, 94, 175, 0.28);
}
.side-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 16px 6px;
  font-size: 13px;
  color: #6b7383;
  transition: color 0.2s;
}
.side-item.on { font-weight: 700; color: var(--c-ink); }
.side-item.on::before {
  position: absolute;
  top: 50%;
  left: 0;
  width: 4px;
  height: 22px;
  content: '';
  background: var(--c-primary);
  border-radius: 0 4px 4px 0;
  transform: translateY(-50%);
}
.side-count { font-size: 11px; color: #a3aab6; }
.side-item.on .side-count { color: var(--c-primary); }
.main { display: flex; flex: 1; flex-direction: column; gap: 12px; min-width: 0; }
.subs { display: flex; gap: 8px; }
.sub {
  padding: 7px 14px;
  font-size: 13px;
  color: #4a5262;
  background: #fff;
  border-radius: 999px;
  box-shadow: 0 6px 16px -12px rgba(24, 94, 175, 0.3);
  transition: background 0.2s, color 0.2s;
}
.sub.on { font-weight: 700; color: #fff; background: var(--c-primary); }
.items { display: flex; flex-direction: column; gap: 10px; }
.empty { padding: 40px 0; text-align: center; }
.compact :deep(.svc-img) { width: 72px; height: 72px; }
</style>
