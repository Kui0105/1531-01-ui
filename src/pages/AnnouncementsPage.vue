<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { notices } from '../data.js'

const nav = inject('nav')
const tabs = ['全部', '活动', '门店', '科普', '公告']
const tab = ref('全部')
const list = computed(() => (tab.value === '全部' ? notices : notices.filter((n) => n.tag === tab.value)))
const top = notices[0]
</script>

<template>
  <AppScreen title="平台公告">
    <div class="pad stack">
      <button class="feat" @click="nav.go('announcementDetail', { id: top.id })">
        <img :src="top.cover" alt="" />
        <span class="feat-veil" aria-hidden="true"></span>
        <span class="feat-copy">
          <span class="tag tag-pill feat-tag">置顶 · {{ top.tag }}</span>
          <b>{{ top.title }}</b>
          <span class="t-12 num">{{ top.date }}</span>
        </span>
      </button>

      <div class="chips" role="tablist">
        <button v-for="t in tabs" :key="t" class="chip" :class="{ on: tab === t }" role="tab" :aria-selected="tab === t" @click="tab = t">{{ t }}</button>
      </div>

      <button v-for="(n, i) in list" :key="n.id" class="item card fade-up" :style="{ '--d': `${i * 60}ms` }" @click="nav.go('announcementDetail', { id: n.id })">
        <span class="grow item-body">
          <span class="row">
            <span class="tag" :class="n.tag === '公告' ? 'tag-gray' : n.tag === '活动' ? '' : 'tag-blue'">{{ n.tag }}</span>
            <span class="t-12 muted num">{{ n.date }}</span>
          </span>
          <b class="item-title">{{ n.title }}</b>
          <span class="t-12 muted clamp">{{ n.sum }}</span>
        </span>
        <span v-if="n.cover" class="thumb item-img"><img :src="n.cover" alt="" /></span>
        <span v-else class="item-ico"><Icon name="bell" :size="22" /></span>
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.feat { position: relative; display: block; height: 180px; overflow: hidden; text-align: left; border-radius: 22px; box-shadow: 0 14px 30px -14px rgba(15, 63, 122, 0.45); }
.feat img { width: 100%; height: 100%; object-fit: cover; }
.feat-veil { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(15, 63, 122, 0.88) 0%, rgba(15, 63, 122, 0.2) 60%, rgba(15, 63, 122, 0) 100%); }
.feat-copy { position: absolute; left: 16px; right: 16px; bottom: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; color: #fff; }
.feat-copy b { font-size: 17px; line-height: 1.4; }
.feat-tag { color: #fff; background: var(--c-primary); }
.item { display: flex; gap: 12px; padding: 14px; text-align: left; }
.item-body { display: flex; flex-direction: column; gap: 6px; }
.item-title { font-size: 15px; line-height: 1.4; }
.clamp { display: -webkit-box; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 1.5; }
.item-img { width: 88px; height: 88px; }
.item-ico { display: grid; place-items: center; flex: none; width: 88px; height: 88px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 14px; }
</style>
