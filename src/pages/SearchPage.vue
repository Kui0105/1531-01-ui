<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const q = ref('')
const history = ref(['膝关节康复', '脑科学评估', '泡沫轴', '营养评估'])
const hot = [
  { t: '青少年运动脑科学评估', h: true },
  { t: '运动损伤精准评估', h: true },
  { t: '儿童营养评估', h: true },
  { t: '颈肩腰放松' },
  { t: '跑步膝康复' },
  { t: '体态矫正' },
  { t: '脊柱侧弯筛查' },
  { t: '踝关节扭伤' },
]

function go(term) {
  const k = (term ?? q.value).trim()
  if (!k) return
  if (!history.value.includes(k)) history.value.unshift(k)
  nav.go('searchResult', { q: k })
}
</script>

<template>
  <AppScreen bg="white">
    <template #left>
      <div class="bar">
        <button class="back-b" aria-label="返回" @click="nav.back()"><Icon name="back" :size="20" :stroke="2.2" /></button>
        <label class="search-box grow">
          <Icon name="search" :size="16" />
          <input v-model="q" type="search" placeholder="搜索评估、康复项目、商品" aria-label="搜索" autofocus @keydown.enter="!$event.isComposing && $event.keyCode !== 229 && go()" />
        </label>
      </div>
    </template>

    <div class="pad stack-lg">
      <section class="sec">
        <div class="sec-head">
          <h2 class="sec-title plain t-14">搜索历史</h2>
          <button class="muted" aria-label="清空搜索历史" @click="history = []"><Icon name="trash" :size="16" /></button>
        </div>
        <div v-if="history.length" class="wrap">
          <button v-for="h in history" :key="h" class="pill" @click="go(h)">{{ h }}</button>
        </div>
        <p v-else class="t-13 muted">暂无搜索记录</p>
      </section>

      <section class="sec">
        <h2 class="sec-title plain t-14">热门搜索</h2>
        <ol class="hot">
          <li v-for="(h, i) in hot" :key="h.t">
            <button @click="go(h.t)">
              <span class="rank num" :class="{ top: i < 3 }">{{ i + 1 }}</span>
              <span class="ellipsis">{{ h.t }}</span>
              <span v-if="h.h" class="tag tag-pill hot-tag">热</span>
            </button>
          </li>
        </ol>
      </section>

      <section class="tip-card">
        <img src="/assets/ip-xiaofan.png" alt="" />
        <div>
          <b class="t-14">不知道选什么？</b>
          <p class="t-12 muted">告诉小凡你的情况，3 分钟推荐合适的评估项目</p>
        </div>
        <button class="btn btn-blue btn-sm" @click="nav.go('messages')">问问小凡</button>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.bar { display: flex; align-items: center; gap: 4px; width: 100%; }
.back-b { display: grid; place-items: center; flex: none; width: 32px; height: 34px; }
.bar .search-box { height: 34px; box-shadow: none; background: #f2f4f7; }
.wrap { display: flex; flex-wrap: wrap; gap: 8px; }
.pill { height: 30px; padding: 0 14px; font-size: 13px; color: #3a4456; background: #f2f4f7; border-radius: 15px; }
.hot { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; margin: 0; padding: 0; list-style: none; }
.hot button { display: flex; align-items: center; gap: 8px; width: 100%; font-size: 14px; text-align: left; }
.rank { flex: none; width: 16px; font-weight: 700; color: #b0b6c0; }
.rank.top { color: var(--c-primary-deep); }
.hot-tag { flex: none; padding: 0 5px; font-size: 10px; line-height: 16px; color: #fff; background: var(--c-primary); }
.tip-card { display: flex; align-items: center; gap: 10px; padding: 12px 14px; background: var(--c-blue-soft); border-radius: 18px; }
.tip-card img { width: 46px; height: auto; flex: none; }
.tip-card div { flex: 1; min-width: 0; }
.tip-card p { margin: 2px 0 0; }
</style>
