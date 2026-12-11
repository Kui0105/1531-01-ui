<script setup>
import { inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { stores } from '../data.js'
import { checkout } from '../checkout.js'

const nav = inject('nav')
const route = useRoute()
const picking = route.query.pick === '1'
const current = ref(picking ? checkout.storeId : 1)
function pick(s) {
  current.value = s.id
  if (picking) {
    checkout.storeId = s.id
    nav.back()
    return
  }
  nav.toast(`已切换至 ${s.name}`)
}
</script>

<template>
  <AppScreen title="选择门店">
    <div class="pad stack">
      <div class="row">
        <button class="city" @click="nav.toast('切换城市')">上海<Icon name="down" :size="14" /></button>
        <label class="search-box grow">
          <Icon name="search" :size="16" />
          <input type="search" placeholder="搜索门店名称 / 地址" aria-label="搜索门店" />
        </label>
      </div>

      <div class="loc card">
        <span class="loc-ico"><Icon name="nav" :size="16" /></span>
        <span class="grow">
          <b class="t-13">当前定位</b>
          <span class="t-12 muted ellipsis" style="display: block">静安区南京西路 1601 号</span>
        </span>
        <button class="t-12 t-blue" @click="nav.toast('已重新定位')">重新定位</button>
      </div>

      <h2 class="sec-title" style="margin-top: 6px">附近门店</h2>

      <article v-for="(s, i) in stores" :key="s.id" class="store card fade-up" :class="{ on: current === s.id }" :style="{ '--d': `${i * 70}ms` }">
        <button class="store-main" @click="nav.go('storeDetail', { id: s.id })">
          <span class="thumb store-img"><img :src="s.img" alt="" /></span>
          <span class="grow store-body">
            <span class="between">
              <b class="ellipsis">{{ s.name }}</b>
              <span class="t-12 num t-blue">{{ s.dist }}</span>
            </span>
            <span class="t-12 muted ellipsis">{{ s.addr }}</span>
            <span class="row t-12">
              <span class="tag" :class="s.open ? 'tag-blue' : 'tag-gray'">{{ s.open ? '营业中' : '休息中' }}</span>
              <span class="muted num">{{ s.hours }}</span>
              <span class="row muted" style="gap: 2px"><Icon name="star" :size="12" class="t-orange" />{{ s.rating }}</span>
            </span>
          </span>
        </button>
        <div class="store-act">
          <button class="t-12 row muted" @click="nav.toast('正在拨打门店电话')"><Icon name="phone" :size="14" />电话</button>
          <button class="t-12 row muted" @click="nav.toast('打开地图导航')"><Icon name="nav" :size="14" />导航</button>
          <button class="btn btn-sm" :class="current === s.id ? 'btn-ghost' : 'btn-primary'" @click="pick(s)">{{ current === s.id ? '当前门店' : '选择' }}</button>
        </div>
      </article>
    </div>
  </AppScreen>
</template>

<style scoped>
.city { display: flex; align-items: center; gap: 2px; flex: none; font-size: 15px; font-weight: 700; }
.loc { display: flex; align-items: center; gap: 10px; padding: 12px 14px; }
.loc-ico { display: grid; place-items: center; width: 32px; height: 32px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 50%; }
.store { overflow: hidden; box-shadow: 0 10px 26px -14px rgba(24, 94, 175, 0.24), inset 0 0 0 1.5px transparent; transition: box-shadow 0.25s; }
.store.on { box-shadow: 0 10px 26px -14px rgba(234, 111, 11, 0.4), inset 0 0 0 1.5px var(--c-primary); }
.store-main { display: flex; gap: 12px; width: 100%; padding: 12px; text-align: left; }
.store-img { width: 84px; height: 84px; }
.store-body { display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
.store-body b { font-size: 15px; }
.store-act { display: flex; align-items: center; gap: 18px; padding: 10px 12px; box-shadow: inset 0 1px 0 var(--c-line); }
.store-act .btn { margin-left: auto; }
</style>
