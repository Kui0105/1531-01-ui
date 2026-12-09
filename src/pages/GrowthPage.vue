<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const levels = [
  { n: 'V1 乐享新人', need: 0, off: '无折扣' },
  { n: 'V2 乐享银卡', need: 1000, off: '9.8 折' },
  { n: 'V3 乐享金卡', need: 3000, off: '9.5 折' },
  { n: 'V4 乐享铂金', need: 6000, off: '9 折' },
]
const value = 2680
const perks = [
  { t: '服务折扣', d: '康复服务 9.8 折', icon: 'ticket' },
  { t: '生日福利', d: '生日月专属礼包', icon: 'gift', go: 'birthday' },
  { t: '积分加速', d: '消费积分 1.2 倍', icon: 'sparkle', go: 'points' },
  { t: '专属客服', d: '优先响应', icon: 'headset', go: 'support' },
]
const tasks = [
  { t: '完成一次到店服务', v: '+100 成长值', go: 'booking' },
  { t: '评价已完成服务', v: '+20 成长值', go: 'reviews' },
  { t: '邀请好友注册', v: '+50 成长值', go: 'rewards' },
]
</script>

<template>
  <AppScreen title="会员等级">
    <div class="pad stack">
      <section class="lv">
        <div class="between">
          <span class="t-12 o">当前等级</span>
          <button class="detail t-12" @click="nav.go('growthDetail')">成长值明细<Icon name="right" :size="12" /></button>
        </div>
        <b class="lv-name">V2 乐享银卡</b>
        <span class="t-12 o">成长值 <b class="num">{{ value }}</b> / 3000，再获得 <b class="num">{{ 3000 - value }}</b> 升级金卡</span>
        <span class="bar"><i :style="{ width: `${(value / 3000) * 100}%` }"></i></span>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">我的权益</h2>
        <div class="grid">
          <button v-for="p in perks" :key="p.t" class="perk" @click="p.go ? nav.go(p.go) : nav.toast(p.d)">
            <span class="pi"><Icon :name="p.icon" :size="20" /></span>
            <b class="t-13">{{ p.t }}</b><span class="t-12 muted">{{ p.d }}</span>
          </button>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">等级说明</h2>
        <div v-for="l in levels" :key="l.n" class="between t-13 lvrow" :class="{ cur: l.n.startsWith('V2') }">
          <b>{{ l.n }}</b><span class="muted num">≥ {{ l.need }}</span><span class="t-orange">{{ l.off }}</span>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">成长任务</h2>
        <div v-for="t in tasks" :key="t.t" class="between">
          <span><b class="t-14">{{ t.t }}</b><span class="t-12 t-orange block">{{ t.v }}</span></span>
          <button class="btn btn-ghost btn-sm" @click="nav.go(t.go)">去完成</button>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.detail { display: inline-flex; align-items: center; gap: 2px; padding: 2px 8px; color: #fff; border: 0; border-radius: 10px; background: rgba(255, 255, 255, 0.2); }
.lv { display: flex; flex-direction: column; gap: 8px; padding: 20px; color: #fff; border-radius: 22px; background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue) 60%, #3d86d6); box-shadow: 0 16px 30px -16px rgba(15, 63, 122, 0.7); }
.lv-name { font-size: 24px; font-weight: 800; }
.o { opacity: 0.85; }
.bar { height: 6px; overflow: hidden; border-radius: 3px; background: rgba(255, 255, 255, 0.25); }
.bar i { display: block; height: 100%; border-radius: 3px; background: #ffc48a; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.perk { display: flex; flex-direction: column; gap: 4px; padding: 12px; text-align: left; background: #f7f9fc; border-radius: 14px; }
.pi { display: grid; place-items: center; width: 34px; height: 34px; margin-bottom: 4px; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 10px; }
.lvrow { padding: 6px 0; }
.lvrow b { flex: 1; }
.lvrow .muted { flex: 1; }
.lvrow.cur b { color: var(--c-blue); }
.block { display: block; margin-top: 2px; }
</style>
