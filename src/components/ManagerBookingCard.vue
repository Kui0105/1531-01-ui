<script setup>
import { inject, ref } from 'vue'

const props = defineProps({ booking: { type: Object, required: true }, date: { type: String, default: '2026-12-10' } })
const nav = inject('nav')
const coaches = ['林教练', '赵教练', '陈教练', '周店长']
const picking = ref(false)
const tagCls = { 待服务: '', 服务中: 'tag-blue', 待核销: '', 已完成: 'tag-gray' }

function change(c) {
  props.booking.coach = c
  picking.value = false
  nav.toast(`已更换为${c}`)
}
function verify() {
  props.booking.status = '已完成'
  nav.toast(`订单 ${props.booking.id} 已核销`)
}
</script>

<template>
  <article class="bk">
    <div class="main">
      <img class="cover" :src="booking.img || '/assets/service-knee.png'" :alt="booking.svc" />
      <span class="info">
        <span class="between"><b class="t-14">{{ booking.name }}</b><span class="tag" :class="tagCls[booking.status]">{{ booking.status }}</span></span>
        <span class="t-13 ellipsis">{{ booking.svc }}</span>
        <span class="t-12 muted num">{{ date }} {{ booking.time }} · {{ booking.coach }}</span>
      </span>
    </div>
    <span class="row acts">
      <button class="btn btn-line btn-sm" @click="nav.go('rehabRecord')">查看档案</button>
      <button v-if="booking.status === '待核销'" class="btn btn-primary btn-sm" @click="verify">扫码核销</button>
      <button v-else-if="booking.status !== '已完成'" class="btn btn-ghost btn-sm" :aria-expanded="picking" @click="picking = !picking">更换康复师</button>
    </span>
    <span v-if="picking" class="pick" role="group" aria-label="选择康复师">
      <button v-for="c in coaches" :key="c" class="chip" :class="{ 'on-blue': c === booking.coach }" @click="change(c)">{{ c }}</button>
    </span>
  </article>
</template>

<style scoped>
.bk { display: flex; flex-direction: column; gap: 8px; padding: 12px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.bk:last-child { box-shadow: none; padding-bottom: 0; }
.main { display: flex; gap: 12px; }
.cover { flex: none; width: 72px; height: 72px; object-fit: cover; border-radius: 12px; }
.info { display: flex; flex: 1; flex-direction: column; justify-content: space-between; gap: 2px; min-width: 0; }
.acts { justify-content: flex-end; gap: 8px; }
.pick { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
</style>
