<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BottomSheet from '../components/BottomSheet.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const list = ref([
  { t: '服务满意度评价提醒', d: '张女士对订单 SO2026102501 给出了 5 星评价，点击查看评价内容。', time: '2026-12-09 10:20', go: 'reviewDetail', read: false },
  { t: '客户预约提醒', d: '张女士已预约今日 10:00 膝关节运动康复，请及时跟进。', time: '2026-12-09 09:00', go: 'managerSchedule', read: false },
  { t: '订单核销提醒', d: '服务订单 SO2026102501 待核销，请完成扫码核销。', time: '2026-12-09 08:00', go: 'managerSchedule', read: false },
  { t: '投诉反馈提醒', d: '张女士对订单 SO2026102501 进行了投诉，点击查看投诉内容，请及时处理。', time: '2026-12-08 16:30', go: 'managerComplaints', read: false },
  { t: '客户回访提醒', d: '张女士已完成膝关节运动康复服务，请及时回访。', time: '2026-12-09 09:10', go: 'managerCustomers', read: false },
  { t: '康复复测提醒', d: '客户王女士已到复测节点，请提醒预约复测。', time: '2026-12-07 11:00', go: 'managerRetest', read: true },
])
const notice = ref(null)

function open(m) {
  m.read = true
  if (m.popup) notice.value = m
  else nav.go(m.go)
}
function readAll() {
  list.value.forEach((m) => (m.read = true))
  nav.toast('已全部标为已读')
}
</script>

<template>
  <AppScreen title="消息" tab="managerMessages" role="manager" :back="false">
    <div class="pad stack">
      <div class="between">
        <span class="t-12 muted">{{ list.filter((m) => !m.read).length }} 条未读</span>
        <button class="t-12 t-blue" @click="readAll">全部已读</button>
      </div>
      <button v-for="m in list" :key="m.t" class="card card-pad msg" :aria-haspopup="m.popup ? 'dialog' : undefined" @click="open(m)">
        <span class="grow">
          <span class="row" style="gap: 6px"><i v-if="!m.read" class="dot" aria-label="未读"></i><b class="t-14">{{ m.t }}</b></span>
          <span class="t-13 muted block">{{ m.d }}</span>
          <span class="t-12 muted block num">{{ m.time }}</span>
        </span>
        <Icon name="right" :size="14" />
      </button>
    </div>

    <BottomSheet :open="!!notice" :title="notice?.t" @close="notice = null">
      <p class="t-14 body">{{ notice?.d }}</p>
      <span class="t-12 muted num">{{ notice?.time }}</span>
      <button class="btn btn-primary ok" @click="notice = null">知道了</button>
    </BottomSheet>
  </AppScreen>
</template>

<style scoped>
.msg { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; }
.msg > svg { flex-shrink: 0; color: #b0b6c0; }
.dot { width: 7px; height: 7px; background: #f0483e; border-radius: 50%; }
.block { display: block; margin-top: 4px; line-height: 1.5; }
.t-blue { color: var(--c-blue); }
.body { line-height: 1.6; color: #4a5263; }
.ok { width: 100%; height: 44px; }
</style>
