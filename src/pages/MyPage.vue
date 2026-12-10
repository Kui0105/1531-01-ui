<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import MeLineIcon from '../components/MeLineIcon.vue'

const nav = inject('nav')
const showSupport = ref(false)
function openTool(t) {
  if (t.go === 'support') showSupport.value = true
  else nav.go(t.go)
}
const stats = [
  { v: '680', t: '成长值', go: 'growth' },
  { v: '320', t: '积分', go: 'points' },
  { v: '6', t: '剩余卡次', go: 'remainCards' },
]
const services = [
  { t: '我的订单', img: 'orders', go: 'orders' },
  { t: '我的预约', img: 'bookings', n: 1, go: 'myBookings' },
  { t: '康复档案', img: 'archive', go: 'rehabRecord' },
  { t: '售后/退款', img: 'aftersale', go: 'afterSaleOrders' },
]
const tools = [
  { t: '优惠券', img: 'coupon', go: 'coupons' },
  { t: '邀请有礼', img: 'invite', go: 'rewards' },
  { t: '生日福利', img: 'birthday', go: 'birthday' },
  { t: '我的评价', img: 'review', go: 'reviews' },
  { t: '收货地址', img: 'address', go: 'addresses' },
  { t: '投诉反馈', img: 'feedback', go: 'complaints' },
  { t: '联系客服', img: 'support', go: 'support' },
  { t: '设置', img: 'settings', go: 'settings' },
]
</script>

<template>
  <AppScreen :back="false" tab="my">
    <div class="pad stack-lg">
      <section class="me">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <div class="grow">
          <h1>王妈妈</h1>
          <button class="lv" @click="nav.go('growth')"><Icon name="award" :size="12" />银卡会员</button>
          <span class="t-12 muted store"><Icon name="pin" :size="12" />绑定门店 · 静安运动康复中心</span>
        </div>
        <button class="prof" @click="nav.go('profile')">
          <Icon name="edit" :size="14" />完善资料<Icon name="right" :size="12" />
        </button>
      </section>

      <section class="vip">
        <button v-for="s in stats" :key="s.t" @click="nav.go(s.go, s.q)">
          <b class="num">{{ s.v }}</b><span>{{ s.t }}</span>
        </button>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">我的服务</h2>
        <div class="grid4">
          <button v-for="o in services" :key="o.t" class="g-item" @click="nav.go(o.go)">
            <span class="g-ico warm"><MeLineIcon :name="o.img" /><i v-if="o.n" class="badge num">{{ o.n }}</i></span>
            <span class="t-12">{{ o.t }}</span>
          </button>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">常用功能</h2>
        <div class="grid4 tools">
          <button v-for="t in tools" :key="t.t" class="g-item" @click="openTool(t)">
            <span class="g-ico cool"><MeLineIcon :name="t.img" /></span>
            <span class="t-12">{{ t.t }}</span>
          </button>
        </div>
      </section>
    </div>

    <div v-if="showSupport" class="mask" @click.self="showSupport = false">
      <div class="sheet" role="dialog" aria-label="联系客服">
        <div class="sheet-hd">
          <h2>联系客服</h2>
          <button class="x" aria-label="关闭" @click="showSupport = false"><Icon name="close" :size="18" /></button>
        </div>
        <button class="sup" @click="showSupport = false; nav.toast && nav.toast('正在接入在线客服')">
          <span class="sup-ico"><MeLineIcon name="support" :size="22" /></span>
          <span class="grow"><b>在线客服</b><span class="t-12 muted">官方在线客服</span></span>
          <Icon name="right" :size="14" />
        </button>
        <a class="sup" href="tel:021-5555-6818">
          <span class="sup-ico phone"><Icon name="phone" :size="20" /></span>
          <span class="grow"><b>电话客服</b><span class="t-12 muted">021-5555-6818 · 工作日 09:00–18:00</span></span>
          <Icon name="right" :size="14" />
        </a>
      </div>
    </div>
  </AppScreen>
</template>

<style scoped>
.me { display: flex; align-items: center; gap: 14px; padding-top: 4px; }
.ava { width: 64px; height: 64px; background: #fff; box-shadow: 0 0 0 3px #fff, 0 8px 18px -6px rgba(24, 94, 175, 0.3); }
.ava img { object-fit: contain; padding-top: 4px; }
.me h1 { margin: 0 0 4px; font-size: 21px; font-weight: 800; }
.lv { display: inline-flex; align-items: center; gap: 3px; height: 20px; padding: 0 8px; font-size: 11px; font-weight: 700; color: #6b4a12; background: linear-gradient(90deg, #f3e2bf, #e6c88f); border-radius: 10px; }
.me .grow { min-width: 0; }
.store { display: flex; align-items: center; gap: 3px; margin-top: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.store svg { flex: none; }
.vip { display: grid; grid-template-columns: repeat(3, 1fr); padding: 18px 0; color: #fff; border-radius: 22px; background: linear-gradient(130deg, var(--c-blue-deep) 0%, var(--c-blue) 60%, #3d86d6 100%); box-shadow: 0 16px 30px -16px rgba(15, 63, 122, 0.7); }
.vip button { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; color: inherit; font-size: 12px; }
.vip button + button::before { content: ''; position: absolute; left: 0; top: 8px; bottom: 8px; width: 1px; background: rgba(255, 255, 255, 0.18); }
.vip span { opacity: 0.78; }
.vip b { font-size: 22px; }
.prof { display: inline-flex; align-items: center; gap: 4px; flex: none; height: 30px; padding: 0 10px 0 12px; font-size: 12px; font-weight: 600; color: var(--c-primary-deep); background: #fff; border-radius: 15px; box-shadow: 0 0 0 1px var(--c-primary-soft), 0 6px 14px -8px rgba(240, 120, 30, 0.5); }
.prof svg:last-child { opacity: 0.6; }
.grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px 0; }
.g-item { display: flex; flex-direction: column; align-items: center; gap: 8px; color: #4a5262; }
.g-ico { position: relative; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 16px; }
.g-ico.warm { color: #f07a1e; background: linear-gradient(160deg, #fff8f1 0%, #ffefdf 100%); box-shadow: inset 0 0 0 1px rgba(240, 122, 30, 0.1); }
.g-ico.cool { color: #1e64b8; background: linear-gradient(160deg, #f5f9ff 0%, #e8f1fc 100%); box-shadow: inset 0 0 0 1px rgba(30, 100, 184, 0.09); }
.g-item:active .g-ico { transform: scale(0.94); }
.g-ico { transition: transform 0.15s ease; }
.mask { position: absolute; inset: 0; z-index: 40; display: flex; align-items: flex-end; background: rgba(15, 25, 40, 0.45); }
.sheet { display: flex; flex-direction: column; gap: 10px; width: 100%; padding: 18px 16px 34px; background: #fff; border-radius: 22px 22px 0 0; }
.sheet-hd { display: flex; align-items: center; justify-content: space-between; padding-bottom: 4px; }
.sheet-hd h2 { margin: 0; font-size: 17px; font-weight: 800; }
.x { display: grid; place-items: center; width: 30px; height: 30px; color: #8a93a3; background: #f3f5f9; border-radius: 15px; }
.sup { display: flex; align-items: center; gap: 12px; padding: 14px; color: #9aa3b2; text-align: left; text-decoration: none; background: #f7f9fc; border-radius: 16px; }
.sup .grow { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
.sup b { font-size: 15px; color: var(--c-ink, #1b2333); }
.sup-ico { display: grid; place-items: center; width: 42px; height: 42px; background: #fff; border-radius: 13px; }
.sup-ico:not(.phone) { color: #1e64b8; box-shadow: inset 0 0 0 1px rgba(30, 100, 184, 0.1); }
.sup-ico.phone { color: #fff; background: linear-gradient(135deg, #ffa04a, var(--c-primary-deep)); }
.badge { position: absolute; top: -5px; right: -6px; min-width: 16px; height: 16px; padding: 0 4px; font-size: 10px; font-style: normal; font-weight: 700; line-height: 16px; color: #fff; background: #f0483e; border: 2px solid #fff; border-radius: 8px; box-sizing: content-box; }
</style>
