<script setup>
import AppScreen from '../components/AppScreen.vue'

const value = 2680
const logs = [
  { t: '服务订单消费', d: '2026-11-18 14:30', v: 328 },
  { t: '商品订单消费', d: '2026-11-10 10:20', v: 252 },
  { t: '预约到店核销', d: '2026-11-02 16:00', v: 100 },
  { t: '评价已完成服务', d: '2026-10-26 19:12', v: 20 },
  { t: '邀请好友注册', d: '2026-10-15 09:40', v: 50 },
]
</script>

<template>
  <AppScreen title="成长值明细">
    <div class="pad stack">
      <section class="hero">
        <span class="t-12 o">当前成长值</span>
        <b class="num big">{{ value }}</b>
        <span class="t-12 o">消费按 1:1 获得成长值，到店核销另有奖励</span>
      </section>
      <section class="card card-pad sec">
        <h2 class="sec-title">成长值明细</h2>
        <div v-for="l in logs" :key="l.d" class="between row">
          <span><b class="t-14">{{ l.t }}</b><span class="t-12 muted block num">{{ l.d }}</span></span>
          <b class="num t-orange">+{{ l.v }}</b>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 6px; padding: 20px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #3a86d6, var(--c-blue)); }
.o { opacity: 0.85; }
.big { font-size: 34px; font-weight: 800; }
.row + .row { padding-top: 12px; box-shadow: inset 0 1px 0 var(--c-line); }
.block { display: block; margin-top: 2px; }
</style>
