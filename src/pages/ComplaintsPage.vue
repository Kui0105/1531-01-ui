<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const tab = ref('待受理')
const items = [
  { id: 1, s: '待受理', type: '预约安排', store: '静安运动康复中心', time: '2026-11-04 09:15', text: '希望增加周末上午的预约时段。' },
  { id: 2, s: '处理中', type: '环境设施', store: '徐汇运动康复中心', time: '2026-11-02 18:40', text: '更衣室储物柜数量偏少，高峰期需要排队。' },
  { id: 3, s: '已处理', type: '服务体验', store: '静安运动康复中心', time: '2026-11-01 11:20', text: '前台登记等待时间较长。', reply: '已优化到店签到流程，感谢反馈。' },
]
const list = computed(() => items.filter((i) => i.s === tab.value))
</script>

<template>
  <AppScreen title="投诉反馈">
    <template #footer><button class="btn btn-primary btn-block" @click="nav.go('complaintForm')"><Icon name="plus" :size="16" />新增投诉</button></template>
    <div class="seg">
      <button v-for="t in ['待受理', '处理中', '已处理']" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
    </div>
    <div class="pad stack list">
      <article v-for="i in list" :key="i.id" class="card card-pad item">
        <span class="between"><b class="t-14">{{ i.type }}</b><span class="tag" :class="i.s === '已处理' ? 'tag-gray' : i.s === '处理中' ? 'tag-blue' : ''">{{ i.s }}</span></span>
        <span class="t-12 muted">{{ i.store }} · 提交时间 <span class="num">{{ i.time }}</span></span>
        <p class="t-13">{{ i.text }}</p>
        <p v-if="i.reply" class="t-13 reply">平台回复：{{ i.reply }}</p>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">暂无记录</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.list { padding-top: 12px; }
.item { display: flex; flex-direction: column; gap: 6px; }
.item p { margin: 0; line-height: 1.6; }
.reply { padding: 10px 12px; color: #4a5262; background: #f7f9fc; border-radius: 10px; }
.empty { padding: 60px 0; text-align: center; }
</style>
