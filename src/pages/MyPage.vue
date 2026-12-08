<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const orders = [
  { t: '待付款', icon: 'wallet', n: 0 },
  { t: '待服务', icon: 'calendar', n: 1 },
  { t: '已完成', icon: 'check', n: 0 },
  { t: '评价', icon: 'star', n: 2 },
]
const tools = [
  { t: '康复档案', icon: 'file', go: 'rehabRecord' },
  { t: '评估报告', icon: 'chart', go: 'assessmentReport' },
  { t: '常用门店', icon: 'pin', go: 'storeList' },
  { t: '购物车', icon: 'cart', go: 'cart' },
  { t: '优惠券', icon: 'ticket' },
  { t: '平台公告', icon: 'bell', go: 'announcements' },
  { t: '在线客服', icon: 'headset', go: 'messages' },
  { t: '设置', icon: 'settings' },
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
        <button class="t-12 muted row" style="gap: 2px" @click="nav.go('role')">切换身份<Icon name="right" :size="12" /></button>
      </section>

      <section class="vip">
        <div class="vip-top">
          <span class="row"><Icon name="award" :size="18" /><b>乐享会员</b></span>
          <span class="t-12">有效期至 2027-06-30</span>
        </div>
        <div class="vip-stats">
          <div><b class="num">1,280</b><span>积分</span></div>
          <div><b class="num">3</b><span>优惠券</span></div>
          <div><b class="num">¥268</b><span>余额</span></div>
        </div>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title">我的预约</h2>
          <button class="sec-more" @click="nav.go('myBookings')">全部<Icon name="right" :size="12" /></button>
        </div>
        <div class="grid4">
          <button v-for="o in orders" :key="o.t" class="g-item" @click="nav.go('myBookings')">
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
          <button v-for="t in tools" :key="t.t" class="g-item" @click="t.go ? nav.go(t.go) : nav.toast(`${t.t}设计中`)">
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
.vip-top { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; }
.vip-top b { font-size: 16px; }
.vip-top .row svg { color: #ffc48a; }
.vip-top > span:last-child { opacity: 0.75; }
.vip-stats { display: grid; grid-template-columns: repeat(3, 1fr); padding: 12px 0 14px; background: rgba(255, 255, 255, 0.08); }
.vip-stats div { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 12px; }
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
