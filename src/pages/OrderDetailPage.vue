<script setup>
import { inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const route = useRoute()
const no = route.query.no || 'LF202611020018'
const usage = [
  { t: '2026-11-03 15:20', d: '第 2 次核销 · 林教练' },
  { t: '2026-10-28 16:00', d: '第 1 次核销 · 林教练' },
]
</script>

<template>
  <AppScreen title="订单详情">
    <template #footer>
      <button class="btn btn-line" @click="nav.go('afterSale', { no })">申请售后</button>
      <button class="btn btn-primary grow" @click="nav.go('booking')">立即预约</button>
    </template>
    <div class="pad stack">
      <section class="status card card-pad">
        <span class="row"><Icon name="ticket" :size="20" /><b>待使用</b></span>
        <span class="t-12">剩余 1 / 3 次 · 有效期至 2027-02-28</span>
      </section>

      <section class="card code">
        <p class="t-13 muted">到店核销码</p>
        <img src="/assets/qr-code.png" alt="到店核销二维码" class="qr" @error="(e) => (e.target.style.display = 'none')" />
        <span class="qr-ph" aria-hidden="true"><Icon name="qr" :size="96" :stroke="1.4" /></span>
        <b class="num code-no">8826 4410 3317</b>
        <span class="t-12 muted">员工扫码完成核销</span>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">服务项目</span><span class="cell-value">膝关节运动康复</span></div>
        <div class="cell"><span class="cell-label">规格</span><span class="cell-value">50 分钟 · 数量 ×1 · 单价 ¥328</span></div>
        <div class="cell"><span class="cell-label">优惠券抵扣</span><span class="cell-value num">−¥0</span></div>
        <div class="cell"><span class="cell-label">积分抵扣</span><span class="cell-value num">−¥5</span></div>
        <div class="cell"><span class="cell-label">实付金额</span><span class="cell-value price"><small>¥</small>323</span></div>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">订单编号</span><span class="cell-value num">{{ no }}</span></div>
        <div class="cell"><span class="cell-label">下单时间</span><span class="cell-value num">2026-11-02 10:18</span></div>
        <div class="cell"><span class="cell-label">支付方式</span><span class="cell-value">微信支付</span></div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">使用记录</h2>
        <div v-for="u in usage" :key="u.t" class="between t-13">
          <span>{{ u.d }}</span><span class="muted num">{{ u.t }}</span>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.status { display: flex; flex-direction: column; gap: 6px; color: #fff; background: linear-gradient(130deg, var(--c-blue-deep), var(--c-blue)); }
.status b { font-size: 18px; }
.status .t-12 { opacity: 0.8; }
.code { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 16px; }
.code p { margin: 0; }
.qr { width: 150px; height: 150px; }
.qr-ph { display: grid; place-items: center; width: 150px; height: 150px; color: var(--c-ink); background: #f5f7fa; border-radius: 14px; }
.qr:not([style*='none']) + .qr-ph { display: none; }
.code-no { font-size: 18px; letter-spacing: 0.1em; }
</style>
