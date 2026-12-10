<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const stats = [
  { k: '积分余额', v: '320', go: 'points' },
  { k: '佣金余额', v: '¥128.00', go: 'commissionDetails' },
  { k: '昨日收益', v: '¥28.00', go: 'commissionDetails' },
  { k: '累计收益', v: '¥228.00', go: 'commissionDetails' },
]
const entries = [
  { t: '推广名片', d: '生成专属海报邀请好友', icon: 'qr', go: 'promotionPoster' },
  { t: '推广团队', d: '查看已邀请的成员', icon: 'user', go: 'promotionTeam' },
  { t: '推广订单', d: '好友下单与积分奖励', icon: 'file', go: 'promotionOrders' },
  { t: '佣金明细', d: '佣金到账与支出记录', icon: 'chart', go: 'commissionDetails' },
  { t: '佣金提现', d: '提现到银行卡', icon: 'wallet', go: 'promotionWithdraw' },
  { t: '提现记录', d: '审核与打款进度', icon: 'clock', go: 'withdrawalRecords' },
]

function copyCode() {
  navigator.clipboard?.writeText('LF1008').catch(() => {})
  nav.toast('邀请码已复制')
}
</script>

<template>
  <AppScreen title="邀请有礼">
    <div class="pad stack">
      <section class="hero">
        <div class="who">
          <img src="/assets/ip-xiaofan.png" alt="" class="avatar" />
          <span class="grow">
            <b class="t-16">林间微光</b>
            <button class="code t-12 num" @click="copyCode">邀请码 LF1008 · 复制</button>
          </span>
        </div>
        <div class="stats">
          <button v-for="s in stats" :key="s.k" @click="nav.go(s.go)">
            <b class="num">{{ s.v }}</b><span>{{ s.k }}</span>
          </button>
        </div>
      </section>

      <section class="card list">
        <button v-for="e in entries" :key="e.t" class="item" @click="nav.go(e.go)">
          <span class="ei"><Icon :name="e.icon" :size="18" /></span>
          <span class="grow"><b class="t-14">{{ e.t }}</b><span class="t-12 muted block">{{ e.d }}</span></span>
          <Icon name="right" :size="14" class="muted" />
        </button>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 16px; padding: 18px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #ffa043, var(--c-primary) 45%, var(--c-primary-deep)); }
.who { display: flex; align-items: center; gap: 12px; }
.avatar { width: 50px; height: 50px; border-radius: 50%; object-fit: cover; background: #fff; border: 2px solid rgba(255, 255, 255, 0.7); }
.grow { flex: 1; min-width: 0; }
.t-16 { display: block; font-size: 17px; font-weight: 800; }
.code { margin-top: 4px; padding: 2px 8px; color: #fff; border: 0; border-radius: 8px; background: rgba(255, 255, 255, 0.2); }
.stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.stats button { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; padding: 10px 14px; font-size: 12px; color: #fff; text-align: left; background: rgba(255, 255, 255, 0.16); border: 0; border-radius: 14px; }
.stats b { max-width: 100%; overflow: hidden; font-size: 18px; text-overflow: ellipsis; white-space: nowrap; }
.stats span { opacity: 0.85; }
.list { display: flex; flex-direction: column; padding: 4px 16px; }
.item { display: flex; align-items: center; gap: 12px; padding: 14px 0; text-align: left; background: none; border: 0; }
.item + .item { box-shadow: inset 0 1px 0 var(--c-line); }
.ei { display: grid; place-items: center; flex: none; width: 36px; height: 36px; color: var(--c-primary-deep); border-radius: 12px; background: #fff3e6; }
.block { display: block; margin-top: 2px; }
</style>
