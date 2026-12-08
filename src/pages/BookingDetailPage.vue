<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { bookings } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const b = computed(() => bookings.find((x) => x.id === route.query.id) || bookings[0])

// deterministic pseudo QR pattern for the mock check-in code
const cells = Array.from({ length: 21 * 21 }, (_, i) => {
  const x = i % 21, y = Math.floor(i / 21)
  const finder = (a, b) => a < 7 && b < 7 && (a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5))
  if (finder(x, y) || finder(20 - x, y) || finder(x, 20 - y)) return 1
  if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) return 0
  return (x * 7 + y * 13 + x * y) % 3 === 0 ? 1 : 0
})
</script>

<template>
  <AppScreen title="预约详情" bg="plain">
    <div class="status-band" :class="b.status">
      <div class="pad">
        <h1>{{ b.statusText }}</h1>
        <p class="t-13">{{ b.status === 'pending' ? '请于预约时间前 15 分钟到店，出示核销码签到' : b.status === 'done' ? '服务已完成，感谢您的信任' : '订单已取消，款项已原路退回' }}</p>
      </div>
    </div>

    <div class="pad stack body">
      <section v-if="b.status === 'pending'" class="card card-pad code">
        <p class="t-13 muted">到店核销码</p>
        <div class="qr" role="img" aria-label="核销二维码">
          <i v-for="(c, i) in cells" :key="i" :class="{ on: c }"></i>
        </div>
        <b class="num code-no">8826 3150 4471</b>
        <span class="t-12 muted">核销码每 60 秒自动刷新</span>
      </section>

      <section class="card card-pad svc">
        <span class="thumb svc-img"><img :src="b.service.img" alt="" /></span>
        <span class="grow">
          <b class="t-14">{{ b.service.name }}</b>
          <span class="t-12 muted" style="display: block; margin: 4px 0">{{ b.service.time }} · 康复师 {{ b.coach.name }}</span>
          <span class="price"><small>¥</small>{{ b.service.price }}</span>
        </span>
      </section>

      <section class="card cells">
        <div class="cell"><span class="cell-label">预约时间</span><span class="cell-value num">{{ b.date }} {{ b.time }}</span></div>
        <div class="cell">
          <span class="cell-label">服务门店</span>
          <span class="cell-value">{{ b.store.name }}<span class="t-12 muted" style="display: block">{{ b.store.addr }}</span></span>
          <button class="round" aria-label="导航" @click="nav.toast('打开地图导航')"><Icon name="nav" :size="15" /></button>
        </div>
        <div class="cell"><span class="cell-label">就诊人</span><span class="cell-value">王小乐 · 138****6621</span></div>
        <div class="cell"><span class="cell-label">订单编号</span><span class="cell-value num">{{ b.id }}</span></div>
        <div class="cell"><span class="cell-label">实付金额</span><span class="cell-value price" style="font-size: 16px"><small>¥</small>{{ b.service.price }}</span></div>
      </section>
    </div>

    <template #footer>
      <button class="btn btn-line" @click="nav.go('messages')"><Icon name="headset" :size="16" />联系门店</button>
      <button v-if="b.status === 'pending'" class="btn btn-line grow" @click="nav.toast('已提交取消申请')">取消预约</button>
      <button v-else class="btn btn-primary grow" @click="nav.go('booking', { id: b.service.id })">再次预约</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.status-band { margin-top: -99px; padding: 106px 0 56px; color: #fff; background: linear-gradient(150deg, #ffa043, var(--c-primary) 50%, var(--c-primary-deep)); }
.status-band.done { background: linear-gradient(150deg, #2a74c8, var(--c-blue) 50%, var(--c-blue-deep)); }
.status-band.cancel { background: linear-gradient(150deg, #a9b1bd, #8a93a3); }
.status-band h1 { margin: 0 0 4px; font-size: 22px; font-weight: 800; }
.status-band p { margin: 0; opacity: 0.9; }
.body { position: relative; margin-top: -40px; }
.code { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.code p { margin: 0; }
.qr { display: grid; grid-template-columns: repeat(21, 1fr); width: 168px; height: 168px; padding: 8px; background: #fff; border-radius: 12px; box-shadow: inset 0 0 0 1px var(--c-line); }
.qr i.on { background: var(--c-ink); }
.code-no { font-size: 20px; letter-spacing: 0.08em; color: var(--c-blue-deep); }
.svc { display: flex; gap: 12px; }
.svc-img { width: 72px; height: 72px; }
.cell { align-items: flex-start; }
.round { display: grid; place-items: center; flex: none; width: 30px; height: 30px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 50%; }
</style>
