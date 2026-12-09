<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const tab = ref('可使用')
const coupons = [
  { v: 50, cond: '满 ¥100 可用', t: '新人服务满减券', scope: '全部康复服务', exp: '2026-12-31', s: '可使用', go: 'serviceList' },
  { v: 20, cond: '满 ¥199 可用', t: '商城满减券', scope: '运动营养/康复器材', exp: '2026-12-20', s: '可使用', go: 'products' },
  { v: 30, cond: '无门槛', t: '生日专享券', scope: '全部康复服务', exp: '2026-12-31', s: '可使用', go: 'serviceList' },
  { v: 15, cond: '满 ¥99 可用', t: '评估体验券', scope: '运动脑科学评估', exp: '2026-11-30', s: '已使用' },
  { v: 10, cond: '无门槛', t: '十月签到券', scope: '商城商品', exp: '2026-10-31', s: '已过期' },
]
const list = computed(() => coupons.filter((c) => c.s === tab.value))
</script>

<template>
  <AppScreen title="优惠券">
    <div class="seg">
      <button v-for="t in ['可使用', '已使用', '已过期']" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
    </div>
    <div class="pad stack list">
      <article v-for="c in list" :key="c.t" class="cp card" :class="{ off: c.s !== '可使用' }">
        <div class="cp-v">
          <b class="num"><small>¥</small>{{ c.v }}</b>
          <span class="t-12">{{ c.cond }}</span>
        </div>
        <div class="cp-b grow">
          <b class="t-14">{{ c.t }}</b>
          <span class="t-12 muted">{{ c.scope }}</span>
          <span class="t-12 muted num">有效期至 {{ c.exp }}</span>
        </div>
        <button v-if="c.s === '可使用'" class="btn btn-primary btn-sm" @click="nav.go(c.go)">去使用</button>
        <span v-else class="tag tag-gray">{{ c.s }}</span>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">暂无优惠券</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.list { padding-top: 12px; }
.cp { display: flex; align-items: center; gap: 12px; padding: 14px 14px 14px 0; overflow: hidden; }
.cp-v { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; flex: none; width: 92px; color: var(--c-primary-deep); border-right: 1px dashed #f0d9c4; }
.cp-v b { font-size: 26px; line-height: 1.1; }
.cp-v small { font-size: 13px; }
.cp-b { display: flex; flex-direction: column; gap: 3px; }
.cp.off .cp-v { color: #b0b6c0; border-color: var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
</style>
