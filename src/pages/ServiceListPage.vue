<script setup>
import { computed, inject, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { categories, serviceSubCategories, services } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const mainCats = categories.filter((c) => c !== '全部')
const cat = ref(mainCats[0])
const sub = ref(serviceSubCategories[0])
watch(
  () => route.query.cat,
  (q) => {
    if (!mainCats.includes(q)) return
    cat.value = q
    sub.value = serviceSubCategories.find((s) => services.some((x) => x.cat === q && x.sub === s)) || serviceSubCategories[0]
  },
  { immediate: true },
)
const list = computed(() => services.filter((s) => s.cat === cat.value && s.sub === sub.value))
const countOf = (c) => services.filter((s) => s.cat === c).length
const subCount = (s) => services.filter((x) => x.cat === cat.value && x.sub === s).length
</script>

<template>
  <AppScreen :back="false" tab="serviceList">
    <template #left>
      <h1 class="page-h">服务列表</h1>
    </template>

    <div class="layout">
      <div class="filters">
        <div class="cat-tabs" role="tablist" aria-label="一级分类">
          <button
            v-for="c in mainCats"
            :key="c"
            class="cat-tab"
            :class="{ on: cat === c }"
            role="tab"
            :aria-selected="cat === c"
            @click="cat = c"
          >
            {{ c }}
          </button>
        </div>

        <div class="subs" role="tablist" aria-label="二级分类">
          <button
            v-for="s in serviceSubCategories"
            :key="s"
            class="sub"
            :class="{ on: sub === s }"
            role="tab"
            :aria-selected="sub === s"
            @click="sub = s"
          >
            {{ s }}<span class="sub-num">{{ subCount(s) }}</span>
          </button>
          <span class="total t-12 muted">共 {{ countOf(cat) }} 项</span>
        </div>
      </div>

      <section class="main" :aria-label="`${cat}${sub}`">

        <ul class="items">
          <li v-for="(s, i) in list" :key="`${cat}-${sub}-${s.id}`" class="fade-up" :style="{ '--d': `${i * 50}ms` }">
            <button class="card" :aria-label="`查看${s.name}详情，${s.time}，¥${s.price}`" @click="nav.go('serviceDetail', { id: s.id })">
              <span class="thumb card-img">
                <img :src="s.img" alt="" />
                <span class="card-tag" :class="{ blue: s.tag === '评估' }">{{ s.tag }}</span>
              </span>
              <span class="card-body">
                <strong class="card-name ellipsis">{{ s.name }}</strong>
                <span class="card-desc ellipsis">{{ s.desc }}</span>
                <span class="card-meta">
                  <Icon name="clock" :size="12" />{{ s.time }}
                  <i class="dot" aria-hidden="true" />已约 {{ s.sold }}
                </span>
                <span class="card-foot">
                  <span class="price"><small>¥</small>{{ s.price }}<span class="price-del">¥{{ s.old }}</span></span>
                  <span class="card-cta" aria-hidden="true">预约</span>
                </span>
              </span>
            </button>
          </li>
          <li v-if="!list.length" class="empty t-13 muted">该分类暂无服务</li>
        </ul>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.page-h { margin: 0 0 0 8px; font-size: 20px; font-weight: 800; }
.layout { display: flex; flex-direction: column; gap: 12px; padding: 0 14px 24px; }

.filters {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0 -14px;
  padding: 2px 14px 10px;
  background: linear-gradient(#f4f7fc 80%, rgba(244, 247, 252, 0));
}
/* 视图有 99px 顶部留白给透明导航栏，吸顶时需向上补齐背景，避免卡片从导航下方透出 */
.filters::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 100%;
  height: 120px;
  background: linear-gradient(180deg, #eef4fc, #f4f7fc);
  pointer-events: none;
}
.cat-tabs { display: flex; justify-content: space-between; }
.cat-tab {
  position: relative;
  padding: 8px 2px 10px;
  font-size: 15px;
  color: #5b6475;
  white-space: nowrap;
  transition: color 0.2s;
}
.cat-tab.on { font-weight: 800; color: var(--c-ink); }
.cat-tab.on::after {
  position: absolute;
  bottom: -1px;
  left: 50%;
  width: 22px;
  height: 3px;
  content: '';
  background: var(--c-primary);
  border-radius: 3px;
  transform: translateX(-50%);
}

.subs { display: flex; align-items: center; gap: 8px; }
.sub {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 14px;
  font-size: 13px;
  color: #5b6475;
  background: #fff;
  border: 1px solid #e6ebf3;
  border-radius: 999px;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}
.sub-num { font-size: 11px; color: #a3aab6; }
.sub.on { font-weight: 700; color: var(--c-primary); background: #fff4ea; border-color: var(--c-primary); }
.sub.on .sub-num { color: var(--c-primary); }
.total { margin-left: auto; }

.main { display: flex; flex-direction: column; min-width: 0; }

.items { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.card {
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 10px;
  text-align: left;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 10px 24px -16px rgba(24, 94, 175, 0.28);
  transition: transform 0.25s var(--ease);
}
.card:active { transform: scale(0.98); }
.card-img { position: relative; flex: none; width: 96px; height: 96px; border-radius: 14px; }
.card-tag {
  position: absolute;
  top: 6px;
  left: 6px;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #fff;
  background: var(--c-primary);
  border-radius: 6px;
}
.card-tag.blue { background: #185eaf; }
.card-body { display: flex; flex: 1; flex-direction: column; gap: 3px; min-width: 0; }
.card-name { font-size: 15px; font-weight: 700; }
.card-desc { font-size: 12px; color: #8a92a1; }
.card-meta { display: flex; align-items: center; gap: 3px; font-size: 11px; color: #a3aab6; }
.dot { width: 3px; height: 3px; margin: 0 4px; background: currentColor; border-radius: 50%; }
.card-foot { display: flex; align-items: center; justify-content: space-between; margin-top: auto; }
.card-cta {
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: var(--c-primary);
  border-radius: 999px;
}
.empty { padding: 48px 0; text-align: center; }
</style>
