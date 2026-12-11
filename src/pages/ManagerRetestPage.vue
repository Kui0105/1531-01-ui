<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BottomSheet from '../components/BottomSheet.vue'
import { managerRetests } from '../managerRetests.js'

const nav = inject('nav')
const target = ref(null)
const tab = ref('待处理')
const shown = computed(() => managerRetests.filter((r) => r.done === (tab.value === '已处理')))
const count = (t) => managerRetests.filter((r) => r.done === (t === '已处理')).length

function confirm() {
  target.value.done = true
  nav.toast(`已将${target.value.name}的复测待办标记为已处理`)
  target.value = null
}
</script>

<template>
  <AppScreen title="客户复测待处理" role="manager">
    <div class="pad stack">
      <div class="seg" role="tablist" aria-label="处理状态">
        <button v-for="t in ['待处理', '已处理']" :key="t" role="tab" :aria-selected="tab === t" :class="{ on: tab === t }" @click="tab = t">{{ t }}（{{ count(t) }}）</button>
      </div>
      <p v-if="!shown.length" class="t-13 muted empty">暂无{{ tab }}的复测客户</p>
      <article v-for="r in shown" :key="r.id" class="card card-pad item">
        <div class="row head">
          <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
          <span class="grow">
            <b class="t-14">{{ r.name }}</b>
            <span class="t-12 muted block">{{ r.svc }}</span>
            <span class="t-12 muted block num">复测时间　{{ r.time }}</span>
          </span>
          <span class="tag" :class="r.done ? 'tag-gray' : ''">{{ r.done ? '已处理' : '待处理' }}</span>
        </div>
        <button v-if="!r.done" class="btn btn-ghost mark" aria-haspopup="dialog" @click="target = r">标记已处理</button>
        <p v-else class="t-12 muted done">已提醒客户预约复测</p>
      </article>
    </div>

    <BottomSheet :open="!!target" title="确认标记已处理" @close="target = null">
      <p class="t-14 msg">确认将{{ target?.name }}的客户复测待办标记为已处理吗？</p>
      <div class="foot">
        <button class="btn btn-line" @click="target = null">取消</button>
        <button class="btn btn-primary" @click="confirm">确认处理</button>
      </div>
    </BottomSheet>
  </AppScreen>
</template>

<style scoped>
.empty { text-align: center; padding: 48px 0; }
.item { display: flex; flex-direction: column; gap: 12px; }
.head { align-items: flex-start; gap: 12px; }
.ava { flex: none; width: 44px; height: 44px; }
.block { display: block; margin-top: 3px; }
.mark { width: 100%; height: 40px; }
.done { text-align: center; padding: 8px 0; background: #f6f8fb; border-radius: 10px; }
.tag-gray { color: #8a93a2; background: #f1f3f6; }
.msg { line-height: 1.6; color: #4a5263; }
.foot { display: flex; gap: 10px; }
.foot .btn { flex: 1; height: 44px; }
</style>
