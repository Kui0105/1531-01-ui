<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const q = ref('')
const tab = ref('全部')
const list = [
  { name: '张女士', type: '复购', info: '小张 · 女 · 138****5678', n: 4 },
  { name: '李先生', type: '新客', info: 'Leo · 男 · 139****6789', n: 5 },
  { name: '王女士', type: '沉睡', info: '王女士 · 女 · 136****7890', n: 2 },
  { name: '陈先生', type: '复购', info: '阿陈 · 男 · 137****8901', n: 1 },
]
const shown = computed(() => list.filter((c) => (tab.value === '全部' || c.type === tab.value) && (c.name + c.info).includes(q.value.trim())))
const tagCls = { 复购: '', 新客: 'tag-blue', 沉睡: 'tag-gray' }
</script>

<template>
  <AppScreen title="客户" tab="therapistCustomers" role="employee" :back="false">
    <div class="pad stack">
      <label class="search">
        <Icon name="search" :size="16" />
        <input v-model="q" class="grow" placeholder="搜索客户姓名 / 手机号" aria-label="搜索客户" />
      </label>
      <div class="chips"><button v-for="t in ['全部', '新客', '复购', '沉睡']" :key="t" class="chip" :class="{ 'on-blue': tab === t }" @click="tab = t">{{ t }}</button></div>
      <article v-for="c in shown" :key="c.name" class="card card-pad cus">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <span class="grow">
          <span class="row" style="gap: 6px"><b class="t-14">{{ c.name }}</b><span class="tag" :class="tagCls[c.type]">{{ c.type }}客户</span></span>
          <span class="t-12 muted block num">{{ c.info }}</span>
          <span class="t-12 muted block">服务订单 <b class="num t-orange">{{ c.n }}</b></span>
        </span>
        <button class="btn btn-line btn-sm" @click="nav.go('rehabRecord')">查看档案</button>
      </article>
      <p v-if="!shown.length" class="empty t-13 muted">没有匹配的客户</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.search { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px; color: #9aa1ad; background: #fff; border-radius: 20px; }
.search input { height: 100%; font-size: 14px; color: var(--c-ink); background: none; border: 0; outline: none; }
.cus { display: flex; align-items: center; gap: 12px; }
.ava { width: 44px; height: 44px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.block { display: block; margin-top: 3px; }
.empty { padding: 60px 0; text-align: center; }
</style>
