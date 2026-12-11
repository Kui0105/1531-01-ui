<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { notices } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const n = computed(() => notices.find((x) => x.id === Number(route.query.id)) || notices[0])
</script>

<template>
  <AppScreen title="公告详情" bg="white">
    <article class="pad art">
      <header class="stack" style="gap: 8px">
        <h1>{{ n.title }}</h1>
        <span class="t-12 muted num">{{ n.date }} · 乐凡乐享官方</span>
      </header>

      <p v-for="p in n.body" :key="p">{{ p }}</p>

      <h2>具体说明</h2>
      <ul class="points">
        <li v-for="(p, i) in n.points" :key="p.t">
          <span class="pt-n num">{{ i + 1 }}</span>
          <span><b>{{ p.t }}</b><br /><span class="muted">{{ p.d }}</span></span>
        </li>
      </ul>

      <p class="hl"><Icon name="info" :size="16" />预约到店请提前 10 分钟签到。如需改期或取消，请至少提前 1 小时操作。</p>
    </article>

    <template #footer>
      <button class="btn btn-line" @click="nav.toast('已复制分享链接')"><Icon name="share" :size="16" />分享</button>
      <button class="btn btn-primary grow" @click="nav.go('serviceList')">去预约服务</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.art { display: flex; flex-direction: column; gap: 14px; padding-top: 12px; font-size: 15px; line-height: 1.75; color: #3a4456; }
.art h1 { margin: 0; font-size: 21px; font-weight: 800; line-height: 1.45; color: var(--c-ink); }
.art h2 { display: flex; align-items: center; gap: 8px; margin: 8px 0 0; font-size: 16px; font-weight: 800; color: var(--c-ink); }
.art h2::before { content: ''; width: 4px; height: 14px; border-radius: 2px; background: linear-gradient(180deg, #ffa043, var(--c-primary-deep)); }
.art p { margin: 0; }
.art-img { width: 100%; height: 190px; object-fit: cover; border-radius: 18px; }
.points { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.points li { display: flex; gap: 12px; padding: 12px 14px; font-size: 14px; line-height: 1.6; background: #f6f8fb; border-radius: 14px; }
.points b { color: var(--c-blue-deep); }
.pt-n { display: grid; place-items: center; flex: none; width: 24px; height: 24px; margin-top: 2px; font-size: 13px; font-weight: 700; color: #fff; background: var(--c-blue); border-radius: 50%; }
.hl { display: flex; align-items: center; gap: 6px; padding: 10px 14px; font-weight: 600; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 12px; }
</style>
