<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const list = ref([
  { t: '客户预约提醒', d: '张女士已预约今日 10:00 膝关节运动康复，请及时跟进。', time: '2026-12-09 09:00', go: 'employee', read: false },
  { t: '评估资料填写', d: '李先生的运动损伤评估资料待填写。', time: '2026-12-09 08:30', go: 'employee', read: false },
  { t: '康复小结填写', d: '王女士已完成阶段服务次数，本次康复小结待填写，请完成阶段记录。', time: '2026-12-09 08:10', go: 'employee', read: false },
  { t: '康复纪要填写', d: '陈先生本次服务的康复纪要待填写。', time: '2026-12-08 17:00', go: 'employee', read: false },
  { t: '订单核销提醒', d: '服务订单 SO2026102501 待核销。', time: '2026-12-08 16:30', go: 'employee', read: false },
  { t: '康复复测提醒', d: '王女士已到复测节点，请及时联系客户到店复测。', time: '2026-12-07 10:00', go: 'therapistCustomers', read: true },
])
function open(m) {
  m.read = true
  nav.go(m.go)
}
function readAll() {
  list.value.forEach((m) => (m.read = true))
  nav.toast('已全部标为已读')
}
</script>

<template>
  <AppScreen title="消息" tab="therapistMessages" role="employee" :back="false">
    <div class="pad stack">
      <div class="between"><span class="t-12 muted">未读 {{ list.filter((m) => !m.read).length }} 条</span><button class="t-13 t-blue" @click="readAll">全部已读</button></div>
      <button v-for="m in list" :key="m.t" class="card card-pad msg" @click="open(m)">
        <span class="grow">
          <span class="row" style="gap: 6px"><i v-if="!m.read" class="dot" aria-label="未读"></i><b class="t-14">{{ m.t }}</b></span>
          <span class="t-13 block">{{ m.d }}</span>
          <span class="t-12 muted block num">{{ m.time }}</span>
        </span>
        <Icon name="right" :size="14" />
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.msg { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; }
.msg > svg { flex: none; color: #b0b6c0; }
.block { display: block; margin-top: 4px; line-height: 1.5; }
.dot { width: 7px; height: 7px; background: #e5483e; border-radius: 50%; }
</style>
