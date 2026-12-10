<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { bookings } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const b = computed(() => bookings.find((x) => x.id === route.query.id) || bookings[0])
const tip = computed(() => ({
  pending: '请提前 10 分钟到店，预约开始前 1 小时内不支持改期或取消',
  done: '服务已完成，感谢您的信任',
  cancel: '预约已取消，可重新选择时间预约',
}[b.value.status]))
</script>

<template>
  <AppScreen title="预约详情" bg="plain">
    <div class="status-band" :class="b.status">
      <div class="pad">
        <h1>{{ b.statusText }}</h1>
        <p class="t-13">{{ tip }}</p>
      </div>
    </div>

    <div class="pad stack body">
      <section class="card cells">
        <div class="cell">
          <span class="cell-label">关联订单号</span>
          <span class="cell-value num">{{ b.id }}</span>
          <button class="t-12 t-blue" @click="nav.go('orderDetail')">查看订单</button>
        </div>
      </section>

      <section class="card card-pad">
        <h2 class="sec-title">门店信息</h2>
        <div class="store">
          <span class="grow">
            <b class="t-14">{{ b.store.name }}</b>
            <span class="t-12 muted addr">{{ b.store.addr }}</span>
          </span>
          <button class="navi" @click="nav.toast('打开地图导航')"><Icon name="nav" :size="15" />一键导航</button>
        </div>
      </section>

      <section class="card card-pad">
        <h2 class="sec-title">预约信息</h2>
        <div class="coach">
          <span class="avatar-round ava"><img :src="b.coach.img" alt="" /></span>
          <span class="grow">
            <b class="t-14">{{ b.coach.name }}</b>
            <span class="t-12 muted addr">{{ b.coach.title }}</span>
          </span>
        </div>
        <div class="cells info">
          <div class="cell"><span class="cell-label">预约服务</span><span class="cell-value">{{ b.service.name }}</span></div>
          <div class="cell"><span class="cell-label">预约日期/时间</span><span class="cell-value num">{{ b.date }} {{ b.time.split('-')[0] }}</span></div>
          <div class="cell"><span class="cell-label">服务时长</span><span class="cell-value num">{{ b.service.time }}</span></div>
        </div>
      </section>
    </div>

    <template #footer>
      <template v-if="b.status === 'pending'">
        <button class="btn btn-line grow" @click="nav.toast('已提交取消申请')">取消预约</button>
        <button class="btn btn-primary grow" @click="nav.go('booking', { id: b.service.id })">改期</button>
      </template>
      <button v-else class="btn btn-primary grow" @click="nav.go('booking', { id: b.service.id })">重新预约</button>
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
.sec-title { margin: 0 0 12px; }
.store, .coach { display: flex; align-items: center; gap: 12px; }
.addr { display: block; margin-top: 4px; }
.navi { display: flex; align-items: center; gap: 4px; flex: none; padding: 7px 12px; font-size: 12px; font-weight: 700; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 999px; }
.ava { width: 46px; height: 46px; background: var(--c-blue-soft); }
.info { margin: 12px -16px -16px; border-top: 1px solid var(--c-line); }
.cell-label { flex: none; min-width: 96px; white-space: nowrap; }
</style>
