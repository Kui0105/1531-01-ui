<script setup>
import { inject } from 'vue'
import Icon from './Icon.vue'

defineProps({ b: { type: Object, required: true } })
const nav = inject('nav')
</script>

<template>
  <article class="bk card">
    <button class="bk-main" @click="nav.go('bookingDetail', { id: b.id })">
      <span class="between bk-head">
        <span class="row t-13"><Icon name="pin" :size="14" class="t-blue" />{{ b.store.name }}</span>
        <span class="st t-13" :class="b.status">{{ b.statusText }}</span>
      </span>
      <span class="bk-body">
        <span class="thumb bk-img"><img :src="b.service.img" alt="" /></span>
        <span class="grow">
          <b class="t-14 ellipsis" style="display: block">{{ b.service.name }}</b>
          <span class="t-12 muted row" style="margin: 6px 0 4px"><Icon name="calendar" :size="12" />{{ b.date }} {{ b.time }}</span>
          <span class="t-12 muted">康复师：{{ b.coach.name }}</span>
        </span>
      </span>
    </button>
    <div class="bk-foot">
      <span class="t-12 muted">实付 <b class="price" style="font-size: 15px"><small>¥</small>{{ b.service.price }}</b></span>
      <span class="row">
        <template v-if="b.status === 'pending'">
          <button class="btn btn-line btn-sm" @click="nav.go('booking', { id: b.service.id })">改期</button>
          <button class="btn btn-primary btn-sm" @click="nav.go('bookingDetail', { id: b.id })">查看详情</button>
        </template>
        <template v-else-if="b.status === 'done'">
          <button class="btn btn-line btn-sm" @click="nav.go('assessmentReport')">查看报告</button>
          <button class="btn btn-ghost btn-sm" @click="nav.go('booking', { id: b.service.id })">再次预约</button>
        </template>
        <button v-else class="btn btn-line btn-sm" @click="nav.go('booking', { id: b.service.id })">重新预约</button>
      </span>
    </div>
  </article>
</template>

<style scoped>
.bk { overflow: hidden; }
.bk-main { display: flex; flex-direction: column; gap: 10px; width: 100%; padding: 14px 14px 12px; text-align: left; }
.bk-body { display: flex; gap: 12px; }
.bk-img { width: 72px; height: 72px; }
.st { font-weight: 700; }
.st.pending { color: var(--c-primary-deep); }
.st.done { color: var(--c-blue); }
.st.cancel { color: #a0a7b3; }
.bk-foot { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; box-shadow: inset 0 1px 0 var(--c-line); }
</style>
