<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const tab = ref('全部')
const records = [
  { t: '完成到店服务 · 膝关节运动康复', d: '2026-11-03 15:20', v: 328 },
  { t: '订单积分抵扣', d: '2026-11-02 10:18', v: -500 },
  { t: '评价服务奖励', d: '2026-10-29 19:02', v: 20 },
  { t: '邀请好友注册', d: '2026-10-21 12:30', v: 50 },
  { t: '商城购物 · 运动恢复筋膜球', d: '2026-10-20 16:40', v: 118 },
]
const list = computed(() => records.filter((r) => tab.value === '全部' || (tab.value === '获得' ? r.v > 0 : r.v < 0)))
</script>

<template>
  <AppScreen title="我的积分">
    <div class="pad stack">
      <section class="hero">
        <span class="t-12 o">可用积分</span>
        <b class="num big">1,280</b>
        <span class="t-12 o">100 积分可抵扣 ¥1，单笔最多抵扣订单金额的 10%</span>
        <div class="row acts">
          <button class="btn btn-sm lite" @click="nav.go('products')">积分商城</button>
          <button class="btn btn-sm lite" @click="nav.go('growth')">赚积分</button>
        </div>
      </section>
      <section class="card">
        <div class="seg">
          <button v-for="t in ['全部', '获得', '使用']" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
        </div>
        <div class="cells">
          <div v-for="r in list" :key="r.d" class="cell">
            <span class="grow"><b class="t-14">{{ r.t }}</b><span class="t-12 muted num block">{{ r.d }}</span></span>
            <b class="num" :class="r.v > 0 ? 't-orange' : 'muted'">{{ r.v > 0 ? '+' : '' }}{{ r.v }}</b>
          </div>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 6px; padding: 20px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #ffa043, var(--c-primary) 45%, var(--c-primary-deep)); box-shadow: 0 16px 30px -16px rgba(234, 111, 11, 0.7); }
.big { font-size: 36px; font-weight: 700; line-height: 1.1; }
.o { opacity: 0.88; }
.acts { margin-top: 8px; }
.lite { color: #fff; background: rgba(255, 255, 255, 0.22); }
.block { display: block; margin-top: 3px; }
</style>
