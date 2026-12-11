<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { notices } from '../data.js'

const nav = inject('nav')
</script>

<template>
  <AppScreen title="平台公告">
    <ul class="pad list" aria-label="平台公告列表">
      <li v-for="(n, i) in notices" :key="n.id" class="fade-up" :style="{ '--d': `${i * 60}ms` }">
        <button class="item card" @click="nav.go('announcementDetail', { id: n.id })">
          <span class="item-ico" aria-hidden="true"><Icon :name="n.icon" :size="20" /></span>
          <span class="grow item-body">
            <b class="item-title">{{ n.title }}</b>
            <span class="t-13 muted">{{ n.sum }}</span>
            <span class="t-12 muted num">{{ n.date }}</span>
          </span>
          <Icon name="right" :size="16" class="item-arrow" />
        </button>
      </li>
    </ul>
  </AppScreen>
</template>

<style scoped>
.list { display: flex; flex-direction: column; gap: 12px; margin: 0; list-style: none; }
.item { display: flex; align-items: center; gap: 12px; width: 100%; padding: 14px; text-align: left; }
.item-ico { display: grid; place-items: center; flex: none; width: 44px; height: 44px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 14px; }
.item-body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.item-title { font-size: 15px; line-height: 1.4; }
.item-arrow { flex: none; color: #b4bac5; }
</style>
