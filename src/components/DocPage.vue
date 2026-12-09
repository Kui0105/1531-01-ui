<script setup>
import AppScreen from './AppScreen.vue'

defineProps({ title: String, sections: Array })
</script>

<template>
  <AppScreen :title="title" bg="white">
    <article class="pad doc">
      <p class="t-12 muted">{{ title }} · 更新日期 2026-11-04</p>
      <section v-for="s in sections" :key="s.h">
        <h2>{{ s.h }}</h2>
        <p>{{ s.p }}</p>
      </section>
    </article>
  </AppScreen>
</template>

<style scoped>
.doc { display: flex; flex-direction: column; gap: 18px; padding-top: 8px; }
.doc p { margin: 0; font-size: 14px; line-height: 1.7; color: #4a5262; }
.doc h2 { margin: 0 0 6px; font-size: 16px; font-weight: 800; }
</style>
