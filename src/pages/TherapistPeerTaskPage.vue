<script setup>
import { computed, inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import { peers } from '../therapist.js'

const nav = inject('nav')
const doneCount = computed(() => peers.filter((p) => p.status === '已评价').length)
</script>

<template>
  <AppScreen title="门店协作互评">
    <div class="pad stack">
      <section class="card card-pad head">
        <b class="t-16">2026 年 10 月门店协作互评</b>
        <span class="t-12 muted block">评价周期 11月01日-11月10日 · 评价对象 {{ peers.length }} 人</span>
        <div class="prog" aria-hidden="true"><i :style="{ width: `${(doneCount / peers.length) * 100}%` }"></i></div>
        <span class="t-12 muted num">已完成 {{ doneCount }} / {{ peers.length }}</span>
      </section>
      <button v-for="p in peers" :key="p.id" class="card card-pad per" @click="nav.go('therapistPeerReview', { id: p.id })">
        <img class="cover" :src="p.avatar" :alt="p.name" />
        <span class="grow info">
          <b class="t-15">{{ p.name }}</b>
          <span class="t-12 muted">{{ p.title }}</span>
          <span v-if="p.status === '已评价'" class="t-12 num t-orange">互评 {{ p.score.toFixed(1) }} 分</span>
        </span>
        <span class="tag" :class="{ 'tag-gray': p.status === '已评价' }">{{ p.status }}</span>
        <span class="chev muted" aria-hidden="true">›</span>
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.head { display: flex; flex-direction: column; gap: 6px; }
.block { display: block; }
.prog { height: 6px; margin-top: 6px; overflow: hidden; background: #f1f3f6; border-radius: 3px; }
.prog i { display: block; height: 100%; background: var(--c-primary); border-radius: 3px; transition: width 0.3s; }
.per { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; transition: transform 0.15s; }
.per:active { transform: scale(0.98); }
.cover { flex: none; width: 56px; height: 56px; object-fit: cover; object-position: top; background: var(--c-blue-soft); border-radius: 14px; }
.info { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.chev { font-size: 18px; }
</style>
