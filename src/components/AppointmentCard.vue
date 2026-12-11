<script setup>
import { actionLabel, recordLabel, statusTag } from '../useAppointmentFlow.js'

import { inject } from 'vue'

const props = defineProps({ a: { type: Object, required: true }, date: { type: String, default: '' }, src: { type: String, default: 't' } })
const emit = defineEmits(['archive', 'start', 'record', 'summary', 'scan', 'copy', 'upload'])
const nav = inject('nav')
const openDetail = () => nav.go('staffOrderDetail', { id: props.a.id, src: props.src })
</script>

<template>
  <article class="ac">
    <div class="main" role="button" tabindex="0" :aria-label="`查看${a.name}的${a.svc}订单详情`" @click="openDetail" @keydown.enter="openDetail">
      <img class="cover" :src="a.img" :alt="a.svc" />
      <span class="info">
        <span class="top"><b class="t-14">{{ a.name }}</b><span class="tag" :class="statusTag[a.status]">{{ a.status }}</span></span>
        <span class="t-13 ellipsis">{{ a.svc }} · {{ a.dur }}</span>
        <span class="t-12 muted num ellipsis">{{ date }} {{ a.time }} · {{ a.id }}<template v-if="a.redeemed"> · 已核销</template></span>
      </span>
    </div>
    <div v-if="a.status !== '已完成'" class="acts">
      <template v-if="a.status === '待服务'">
        <button class="btn btn-line btn-sm" @click="emit('archive', a)">查看档案</button>
        <button class="btn btn-ghost btn-sm" @click="emit('start', a)">{{ actionLabel(a) }}</button>
      </template>
      <template v-else-if="a.status === '服务中' && a.isNutrition">
        <button class="btn btn-line btn-sm" @click="emit('copy', a)">复制链接</button>
        <button class="btn btn-ghost btn-sm" @click="emit('upload', a)">上传评估报告</button>
      </template>
      <template v-else-if="a.status === '服务中'">
        <button v-if="a.needSummary && !a.summaryDone" class="btn btn-ghost btn-sm" @click="emit('summary', a)">填写康复小结</button>
        <button v-else-if="!a.needSummary" class="btn btn-ghost btn-sm" @click="emit('record', a)">{{ recordLabel(a) }}</button>
      </template>
      <button v-if="!a.redeemed" class="btn btn-primary btn-sm" @click="emit('scan', a)">核销订单</button>
    </div>
  </article>
</template>

<style scoped>
.ac { display: flex; flex-direction: column; gap: 10px; }
.main { display: flex; gap: 12px; cursor: pointer; }
.cover { flex: none; width: 72px; height: 72px; object-fit: cover; border-radius: 12px; }
.info { display: flex; flex: 1; flex-direction: column; justify-content: space-between; gap: 2px; min-width: 0; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.acts { display: flex; justify-content: flex-end; gap: 8px; }
.tag-gold { color: #a26a00; background: #fff4d6; }
</style>
