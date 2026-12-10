<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const type = ref('服务评价')
const state = ref('待评价')
const items = [
  { id: 1, type: '服务评价', state: '待评价', name: '膝关节运动康复', spec: '50 分钟 × 1 次', meta: '静安运动康复中心 · 林教练', time: '预约时间 2026-10-29 14:00', img: '/assets/service-knee.png' },
  { id: 2, type: '服务评价', state: '已评价', name: '青少年运动脑科学评估', spec: '60 分钟 × 1 次', meta: '静安运动康复中心 · 赵教练', time: '评价时间 2026-11-02 19:02', score: 9, img: '/assets/service-brain.png' },
  { id: 3, type: '商品评价', state: '待评价', name: '深层肌肉放松泡沫轴', spec: '标准款 33cm × 1', meta: '了凡乐享官方店', time: '签收时间 2026-11-06 12:00', img: '/assets/product-roller.png' },
  { id: 4, type: '商品评价', state: '已评价', name: '运动恢复筋膜球', spec: '标准款 × 2', meta: '了凡乐享官方店', time: '评价时间 2026-10-24 21:15', score: 10, img: '/assets/product-band.png' },
]
const list = computed(() => items.filter((i) => i.type === type.value && i.state === state.value))
</script>

<template>
  <AppScreen title="我的评价">
    <div class="seg">
      <button v-for="t in ['服务评价', '商品评价']" :key="t" :class="{ on: type === t }" @click="type = t">{{ t }}</button>
    </div>
    <div class="chips pad filters">
      <button v-for="s in ['待评价', '已评价']" :key="s" class="chip" :class="{ 'on-blue': state === s }" @click="state = s">{{ s }}</button>
    </div>
    <div class="pad stack">
      <article v-for="i in list" :key="i.id" class="card card-pad item">
        <div class="body">
          <img :src="i.img" :alt="i.name" class="cover" />
          <div class="info">
            <b class="t-14 ellipsis">{{ i.name }}</b>
            <span class="t-12 muted">{{ i.spec }}</span>
            <span class="t-12 muted ellipsis">{{ i.meta }}</span>
          </div>
        </div>
        <div class="between foot">
          <span class="t-12 muted num">{{ i.time }}</span>
          <button v-if="i.state === '待评价'" class="btn btn-primary btn-sm" @click="nav.go('reviewForm', { name: i.name, spec: i.spec })">去评价</button>
          <button v-else class="btn btn-line btn-sm" @click="nav.go('reviewDetail', { name: i.name, spec: i.spec, score: i.score })">查看评价</button>
        </div>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">暂无相关评价</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.filters { padding-top: 6px; padding-bottom: 14px; }
.item { display: flex; flex-direction: column; gap: 4px; }
.body { display: flex; align-items: center; gap: 12px; }
.cover { flex: none; width: 68px; height: 68px; object-fit: cover; background: #f5f7fa; border-radius: 12px; }
.info { display: flex; flex: 1; flex-direction: column; gap: 4px; min-width: 0; }
.foot { padding-top: 10px; margin-top: 6px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
</style>
