<script setup>
import { computed, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BookingCard from '../components/BookingCard.vue'
import { bookings } from '../data.js'

const tabs = [
  { k: 'all', t: '全部' },
  { k: 'pending', t: '待服务' },
  { k: 'done', t: '已完成' },
  { k: 'cancel', t: '已取消' },
]
const tab = ref('all')
const list = computed(() => (tab.value === 'all' ? bookings : bookings.filter((b) => b.status === tab.value)))
</script>

<template>
  <AppScreen title="我的预约" bg="plain">
    <div class="seg-wrap">
      <div class="seg" role="tablist">
        <button v-for="t in tabs" :key="t.k" :class="{ on: tab === t.k }" role="tab" :aria-selected="tab === t.k" @click="tab = t.k">{{ t.t }}</button>
      </div>
    </div>
    <div class="pad stack list">
      <BookingCard v-for="(b, i) in list" :key="b.id" :b="b" class="fade-up" :style="{ '--d': `${i * 60}ms` }" />
      <p class="t-12 muted end">— 仅展示近 6 个月的预约 —</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.seg-wrap { margin-top: -6px; }
.seg-wrap .seg { gap: 0; }
.seg-wrap .seg button { flex: 1; text-align: center; }
.list { padding-top: 12px; }
.end { margin: 0; text-align: center; }
</style>
