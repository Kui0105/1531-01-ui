<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const value = 680
const next = 1000
const perks = [
  { t: '会员折扣', d: '购买服务或商品时可享会员优惠，具体优惠金额以订单结算页为准。' },
  { t: '生日福利', d: '可前往“我的—生日福利”查看和领取。', go: 'birthday' },
  { t: '积分权益', d: '推广订单可获得奖励积分，符合条件时可在订单中抵扣。', go: 'points' },
]
</script>

<template>
  <AppScreen title="会员等级">
    <div class="pad stack">
      <section class="lv">
        <div class="between">
          <span class="lv-tag">银卡会员</span>
          <button class="detail t-12" @click="nav.go('growthDetail')">成长值明细<Icon name="right" :size="12" /></button>
        </div>
        <b class="lv-name">成长值 <span class="num">{{ value }}</span></b>
        <span class="t-12 o">距金卡还需 <b class="num">{{ next - value }}</b> 成长值</span>
        <span class="bar" role="progressbar" :aria-valuenow="value" aria-valuemin="0" :aria-valuemax="next" aria-label="金卡升级进度">
          <i :style="{ width: `${(value / next) * 100}%` }"></i>
        </span>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">会员权益说明</h2>
        <ul class="perks">
          <li v-for="p in perks" :key="p.t">
            <b class="t-14">{{ p.t }}</b>
            <p class="t-13 muted">{{ p.d }}</p>
            <button v-if="p.go" class="link t-12" @click="nav.go(p.go)">去查看<Icon name="right" :size="12" /></button>
          </li>
        </ul>
        <p class="t-12 muted note">具体权益及使用条件以平台公布和实际页面展示为准。</p>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">成长值规则</h2>
        <p class="t-13 muted rule">消费可按 1:1 获得成长值；预约到店核销可获得管理端配置的成长值。</p>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.detail { display: inline-flex; align-items: center; gap: 2px; padding: 2px 8px; color: #fff; border: 0; border-radius: 10px; background: rgba(255, 255, 255, 0.2); }
.lv { display: flex; flex-direction: column; gap: 8px; padding: 20px; color: #fff; border-radius: 22px; background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue) 60%, #3d86d6); box-shadow: 0 16px 30px -16px rgba(15, 63, 122, 0.7); }
.lv-tag { padding: 2px 10px; font-size: 12px; font-weight: 700; color: #7a4a12; background: #ffd9a8; border-radius: 999px; }
.lv-name { font-size: 24px; font-weight: 800; }
.o { opacity: 0.85; }
.bar { height: 6px; overflow: hidden; border-radius: 3px; background: rgba(255, 255, 255, 0.25); }
.bar i { display: block; height: 100%; border-radius: 3px; background: #ffc48a; }
.perks { display: flex; flex-direction: column; gap: 14px; margin: 0; padding: 0; list-style: none; }
.perks li { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
.perks p, .rule { margin: 0; line-height: 1.6; }
.link { display: inline-flex; align-items: center; gap: 2px; padding: 0; color: var(--c-primary-deep); }
.note { margin: 14px 0 0; padding-top: 12px; border-top: 1px solid #eef1f6; }
</style>
