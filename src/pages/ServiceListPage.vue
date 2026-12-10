<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { categories, serviceSubCategories, services } from '../data.js'

const nav = inject('nav')
const mainCats = categories.filter((c) => c !== '全部')
const cat = ref(mainCats[0])
const sub = ref(serviceSubCategories[0])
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
      <nav class="side" aria-label="一级分类">
        <button
          v-for="c in mainCats"
          :key="c"
          class="side-item"
          :class="{ on: cat === c }"
          :aria-current="cat === c ? 'true' : undefined"
          @click="cat = c"
        >
          <span class="side-name">{{ c }}</span>
          <span class="side-count">{{ countOf(c) }} 项</span>
        </button>
      </nav>

      <section class="main" :aria-label="`${cat}服务`">
        <header class="cat-head">
          <strong class="cat-title">{{ cat }}</strong>
          <span class="t-12 muted">共 {{ countOf(cat) }} 项服务</span>
        </header>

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
        </div>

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
.layout { display: flex; align-items: stretch; gap: 12px; min-height: 100%; padding: 4px 14px 24px 0; }

.side {
  position: sticky;
  top: 0;
  display: flex;
  flex: none;
  flex-direction: column;
  align-self: flex-start;
  width: 84px;
  padding: 8px 0;
  background: #fff;
  border-radius: 0 22px 22px 0;
  box-shadow: 0 10px 26px -16px rgba(24, 94, 175, 0.28);
}
.side-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin: 2px 6px;
  padding: 14px 2px;
  border-radius: 14px;
  transition: background 0.2s, color 0.2s;
}
.side-name { font-size: 13px; line-height: 1.3; color: #5b6475; white-space: nowrap; }
.side-count { font-size: 11px; color: #a3aab6; }
.side-item.on { background: #fff4ea; }
.side-item.on .side-name { font-weight: 700; color: var(--c-ink); }
.side-item.on .side-count { color: var(--c-primary); }
.side-item.on::before {
  position: absolute;
  top: 50%;
  left: -6px;
  width: 4px;
  height: 24px;
  content: '';
  background: var(--c-primary);
  border-radius: 0 4px 4px 0;
  transform: translateY(-50%);
}

.main { display: flex; flex: 1; flex-direction: column; gap: 12px; min-width: 0; }
.cat-head { display: flex; align-items: baseline; justify-content: space-between; padding: 4px 2px 0; }
.cat-title { font-size: 17px; font-weight: 800; }

.subs {
  display: flex;
  gap: 4px;
  padding: 4px;
  background: #fff;
  border-radius: 999px;
  box-shadow: 0 6px 16px -12px rgba(24, 94, 175, 0.3);
}
.sub {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 0;
  font-size: 13px;
  color: #5b6475;
  border-radius: 999px;
  transition: background 0.2s, color 0.2s;
}
.sub-num { font-size: 11px; color: #a3aab6; }
.sub.on { font-weight: 700; color: #fff; background: var(--c-primary); }
.sub.on .sub-num { color: rgba(255, 255, 255, 0.8); }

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
.card-img { position: relative; flex: none; width: 84px; height: 84px; border-radius: 14px; }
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
