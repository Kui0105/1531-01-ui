<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const orders = [
  { t: '待付款', icon: 'wallet', n: 0, go: 'orders' },
  { t: '待服务', icon: 'calendar', n: 1, go: 'myBookings' },
  { t: '已完成', icon: 'check', n: 0, go: 'orders' },
  { t: '售后/退款', icon: 'shield', n: 0, go: 'afterSaleOrders' },
]
const tools = [
  { t: '康复档案', icon: 'file', go: 'rehabRecord' },
  { t: '评估报告', icon: 'chart', go: 'assessmentReport' },
  { t: '我的卡包', icon: 'wallet', go: 'cards' },
  { t: '优惠券', icon: 'ticket', go: 'coupons' },
  { t: '我的评价', icon: 'star', go: 'reviews' },
  { t: '邀请有礼', icon: 'gift', go: 'rewards' },
  { t: '生日特权', icon: 'sparkle', go: 'birthday' },
  { t: '收货地址', icon: 'pin', go: 'addresses' },
  { t: '购物车', icon: 'cart', go: 'cart' },
  { t: '投诉反馈', icon: 'info', go: 'complaints' },
  { t: '联系客服', icon: 'headset', go: 'support' },
  { t: '设置', icon: 'settings', go: 'settings' },
]
</script>

<template>
  <AppScreen :back="false" tab="my">
    <div class="pad stack-lg">
      <section class="me">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <div class="grow">
          <h1>王妈妈</h1>
          <span class="row t-12 muted"><span class="num">138****6621</span><span class="tag tag-pill">家长</span></span>
        </div>
        <button class="prof" @click="nav.go('profile')">
          <Icon name="edit" :size="14" />完善资料<Icon name="right" :size="12" />
        </button>
      </section>

      <section class="vip">
        <button class="vip-top" @click="nav.go('growth')">
          <span class="row"><Icon name="award" :size="18" /><b>乐享会员</b></span>
          <span class="t-12">有效期至 2027-06-30 ›</span>
        </button>
        <div class="vip-stats">
          <button @click="nav.go('points')"><b class="num">1,280</b><span>积分</span></button>
          <button @click="nav.go('coupons')"><b class="num">3</b><span>优惠券</span></button>
          <button @click="nav.go('cards')"><b class="num">¥268</b><span>余额</span></button>
        </div>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title">我的订单</h2>
          <button class="sec-more" @click="nav.go('orders')">全部<Icon name="right" :size="12" /></button>
        </div>
        <div class="grid4">
          <button v-for="o in orders" :key="o.t" class="g-item" @click="nav.go(o.go)">
            <span class="g-ico"><Icon :name="o.icon" :size="22" /><i v-if="o.n" class="badge num">{{ o.n }}</i></span>
            <span class="t-12">{{ o.t }}</span>
          </button>
        </div>
      </section>

      <button class="next card" @click="nav.go('bookingDetail')">
        <span class="next-ico"><Icon name="clock" :size="18" /></span>
        <span class="grow">
          <b class="t-14">即将开始 · 12月10日 14:00</b>
          <span class="t-12 muted" style="display: block">青少年运动脑科学评估 · 静安运动康复中心</span>
        </span>
        <span class="btn btn-ghost btn-sm">核销码</span>
      </button>

      <section class="card card-pad sec">
        <h2 class="sec-title">常用工具</h2>
        <div class="grid4 tools">
          <button v-for="t in tools" :key="t.t" class="g-item" @click="nav.go(t.go)">
            <span class="g-ico line"><Icon :name="t.icon" :size="22" /></span>
            <span class="t-12">{{ t.t }}</span>
          </button>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.me { display: flex; align-items: center; gap: 14px; padding-top: 4px; }
.ava { width: 64px; height: 64px; background: #fff; box-shadow: 0 0 0 3px #fff, 0 8px 18px -6px rgba(24, 94, 175, 0.3); }
.ava img { object-fit: contain; padding-top: 4px; }
.me h1 { margin: 0 0 4px; font-size: 21px; font-weight: 800; }
.vip { overflow: hidden; color: #fff; border-radius: 22px; background: linear-gradient(130deg, var(--c-blue-deep) 0%, var(--c-blue) 60%, #3d86d6 100%); box-shadow: 0 16px 30px -16px rgba(15, 63, 122, 0.7); }
.vip-top { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 14px 16px; color: inherit; }
.prof { display: inline-flex; align-items: center; gap: 4px; flex: none; height: 30px; padding: 0 10px 0 12px; font-size: 12px; font-weight: 600; color: var(--c-primary-deep); background: #fff; border-radius: 15px; box-shadow: 0 0 0 1px var(--c-primary-soft), 0 6px 14px -8px rgba(240, 120, 30, 0.5); }
.prof svg:last-child { opacity: 0.6; }
.vip-top b { font-size: 16px; }
.vip-top .row svg { color: #ffc48a; }
.vip-top > span:last-child { opacity: 0.75; }
.vip-stats { display: grid; grid-template-columns: repeat(3, 1fr); padding: 12px 0 14px; background: rgba(255, 255, 255, 0.08); }
.vip-stats button { color: inherit; display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 12px; }
.vip-stats span { opacity: 0.75; }
.vip-stats b { font-size: 19px; }
.grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px 0; }
.g-item { display: flex; flex-direction: column; align-items: center; gap: 8px; color: #4a5262; }
.g-ico { position: relative; display: grid; place-items: center; width: 44px; height: 44px; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 14px; }
.g-ico.line { color: var(--c-blue); background: var(--c-blue-soft); }
.badge { position: absolute; top: -5px; right: -6px; min-width: 16px; height: 16px; padding: 0 4px; font-size: 10px; font-style: normal; font-weight: 700; line-height: 16px; color: #fff; background: #f0483e; border: 2px solid #fff; border-radius: 8px; box-sizing: content-box; }
.next { display: flex; align-items: center; gap: 12px; padding: 14px; text-align: left; background: linear-gradient(110deg, #fff4ea, #fff 70%); }
.next-ico { display: grid; place-items: center; flex: none; width: 38px; height: 38px; color: #fff; background: var(--c-primary); border-radius: 12px; }
</style>
