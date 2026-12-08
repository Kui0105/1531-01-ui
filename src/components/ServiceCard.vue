<script setup>
import { inject } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({ s: { type: Object, required: true } })
const nav = inject('nav')
</script>

<template>
  <button class="svc" :aria-label="`查看${s.name}详情，${s.time}，¥${s.price}`" @click="nav.go('serviceDetail', { id: s.id })">
    <span class="thumb svc-img"><img :src="s.img" alt="" /></span>
    <span class="svc-body">
      <strong class="svc-name ellipsis">{{ s.name }}</strong>
      <span class="t-12 muted ellipsis">{{ s.desc }}</span>
      <span class="row t-12 muted">
        <span class="row" style="gap: 3px"><Icon name="clock" :size="12" />{{ s.time }}</span>
        <span class="tag" :class="{ 'tag-blue': s.tag === '评估' }">{{ s.tag }}</span>
      </span>
      <span class="between">
        <span class="price"><small>¥</small>{{ s.price }}<span class="price-del">¥{{ s.old }}</span></span>
        <span class="t-12 muted">已约 {{ s.sold }}</span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.svc {
  display: flex;
  align-items: stretch;
  gap: 12px;
  width: 100%;
  padding: 10px 14px 10px 10px;
  text-align: left;
  background: radial-gradient(120% 140% at 100% 100%, rgba(253, 139, 39, 0.08), rgba(253, 139, 39, 0) 55%), #fff;
  border-radius: 22px;
  box-shadow: 0 10px 26px -14px rgba(24, 94, 175, 0.24);
  transition: transform 0.25s var(--ease), box-shadow 0.25s var(--ease);
}
.svc:hover { transform: translateY(-2px); box-shadow: 0 16px 30px -12px rgba(24, 94, 175, 0.28); }
.svc:active { transform: scale(0.98); }
.svc-img { width: 104px; height: 104px; border-radius: 16px; }
.svc-body { display: flex; flex-direction: column; justify-content: space-between; gap: 4px; flex: 1; min-width: 0; padding: 2px 0; }
.svc-name { font-size: 15px; font-weight: 600; }
</style>
