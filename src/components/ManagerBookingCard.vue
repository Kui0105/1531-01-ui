<script setup>
import { inject, ref } from 'vue'
import { statusTag } from '../useAppointmentFlow.js'

const props = defineProps({ booking: { type: Object, required: true }, date: { type: String, default: '2026-12-10' } })
const emit = defineEmits(['scan'])
const nav = inject('nav')
const coaches = ['林教练', '赵教练', '陈教练', '周店长']
const picking = ref(false)

function change(c) {
  props.booking.coach = c
  picking.value = false
  nav.toast(`已更换为${c}`)
}
</script>

<template>
  <article class="bk">
    <div class="main">
      <img class="cover" :src="booking.img || '/assets/service-knee.png'" :alt="booking.svc" />
      <span class="info">
        <span class="top"><b class="t-14">{{ booking.name }}</b><span class="tag" :class="statusTag[booking.status]">{{ booking.status }}</span></span>
        <span class="t-13 ellipsis">{{ booking.svc }}<template v-if="booking.dur"> · {{ booking.dur }}</template></span>
        <span class="t-12 muted num ellipsis">{{ date }} {{ booking.time }} · {{ booking.coach }}</span>
        <span class="t-12 muted num ellipsis">{{ booking.id }}<template v-if="booking.redeemed"> · 已核销</template></span>
      </span>
    </div>
    <div class="acts">
      <button class="btn btn-line btn-sm" @click="nav.go('rehabRecord')">查看档案</button>
      <button v-if="booking.status === '待服务'" class="btn btn-ghost btn-sm" :aria-expanded="picking" @click="picking = !picking">更换康复师</button>
      <button v-if="booking.status !== '已完成' && !booking.redeemed" class="btn btn-primary btn-sm" @click="emit('scan', booking)">扫码核销</button>
    </div>
    <div v-if="picking" class="pick" role="group" aria-label="选择康复师">
      <button v-for="c in coaches" :key="c" class="chip" :class="{ 'on-blue': c === booking.coach }" @click="change(c)">{{ c }}</button>
    </div>
  </article>
</template>

<style scoped>
.bk { display: flex; flex-direction: column; gap: 10px; }
.main { display: flex; gap: 12px; }
.cover { flex: none; width: 72px; height: 72px; object-fit: cover; border-radius: 12px; }
.info { display: flex; flex: 1; flex-direction: column; justify-content: space-between; gap: 2px; min-width: 0; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.acts { display: flex; justify-content: flex-end; gap: 8px; padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.pick { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
</style>
