<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const nav = inject('nav')
const tab = ref('全部')
const list = ref([
  { id: 1, time: '2026-12-08 16:30', status: '待受理', store: '静安运动康复中心', type: '服务体验', d: '本次服务过程中等待时间较长，希望门店优化预约衔接。', who: '张女士 · 订单 SO2026102501' },
  { id: 2, time: '2026-12-07 11:15', status: '处理中', store: '静安运动康复中心', type: '预约安排', d: '预约时段临时变更，尚未收到明确的改期通知。', who: '陈先生 · 订单 SO2026103004' },
  { id: 3, time: '2026-12-02 14:05', status: '已处理', store: '徐汇运动康复中心', type: '环境设施', d: '休息区域温度偏低，希望调整空调温度。', who: '王女士 · 订单 SO2025091803' },
])
const shown = computed(() => list.value.filter((c) => tab.value === '全部' || c.status === tab.value))
const tagCls = { 待受理: '', 处理中: 'tag-blue', 已处理: 'tag-gray' }
const nextStep = { 待受理: ['受理', '处理中'], 处理中: ['处理完成', '已处理'] }

const confirmMsg = {
  待受理: '受理后状态将变为「处理中」，并通知客户投诉已受理。',
  处理中: '标记处理完成后将通知客户处理结果，且无法撤回。',
}
const pending = ref(null)
const pendingLabel = computed(() => (pending.value ? nextStep[pending.value.status][0] : ''))

function confirmAdvance() {
  const c = pending.value
  const [label, to] = nextStep[c.status]
  c.status = to
  pending.value = null
  nav.toast(`已${label}`)
}
</script>

<template>
  <AppScreen title="投诉反馈">
    <div class="pad stack">
      <div class="chips"><button v-for="t in ['全部', '待受理', '处理中', '已处理']" :key="t" class="chip" :class="{ 'on-blue': tab === t }" @click="tab = t">{{ t }}</button></div>
      <article v-for="c in shown" :key="c.id" class="card card-pad stack-sm">
        <span class="between"><span class="t-12 muted num">{{ c.time }}</span><span class="tag" :class="tagCls[c.status]">{{ c.status }}</span></span>
        <span class="row" style="gap: 6px"><b class="t-14">{{ c.store }}</b><span class="tag tag-gray">{{ c.type }}</span></span>
        <p class="t-13 desc">{{ c.d }}</p>
        <span class="between">
          <span class="t-12 muted num">{{ c.who }}</span>
          <button v-if="nextStep[c.status]" class="btn btn-primary btn-sm" @click="pending = c">{{ nextStep[c.status][0] }}</button>
        </span>
      </article>
      <p v-if="!shown.length" class="empty t-13 muted">暂无{{ tab }}的投诉</p>
    </div>

    <template #overlay>
      <ConfirmDialog
        :open="!!pending"
        :title="`确认${pendingLabel}`"
        :message="pending ? `${pending.who}\n${pending.type} · ${pending.store}\n${confirmMsg[pending.status]}` : ''"
        :confirm-text="pendingLabel"
        @cancel="pending = null"
        @confirm="confirmAdvance"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.stack-sm { display: flex; flex-direction: column; gap: 8px; }
.desc { margin: 0; line-height: 1.55; }
.empty { padding: 60px 0; text-align: center; }
</style>
