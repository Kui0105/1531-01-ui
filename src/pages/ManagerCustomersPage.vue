<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { customers } from '../therapist.js'

const nav = inject('nav')
const q = ref('')
const tab = ref('全部')
const list = customers.map((c) => ({ ...c, n: c.orders.length }))
const shown = computed(() => list.filter((c) => (tab.value === '全部' || c.type === tab.value) && (c.name + c.info).includes(q.value.trim())))
const tagCls = { 复购: '', 新客: 'tag-blue', 沉睡: 'tag-gray' }
</script>

<template>
  <AppScreen title="客户" tab="managerCustomers" role="manager" :back="false">
    <div class="pad stack">
      <label class="search">
        <Icon name="search" :size="16" />
        <input v-model="q" class="grow" placeholder="搜索客户姓名 / 手机号" aria-label="搜索客户" />
      </label>
      <div class="chips" role="tablist" aria-label="客户类型">
        <button v-for="t in ['全部', '新客', '复购', '沉睡']" :key="t" role="tab" class="chip" :class="{ 'on-blue': tab === t }" :aria-selected="tab === t" @click="tab = t">{{ t }}</button>
      </div>
      <article v-for="c in shown" :key="c.id" class="card card-pad cus">
        <div class="cus-top">
          <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
          <span class="grow">
            <span class="row" style="gap: 6px"><b class="t-14">{{ c.name }}</b><span class="tag" :class="tagCls[c.type]">{{ c.type }}客户</span></span>
            <span class="t-12 muted block num">{{ c.info }}</span>
          </span>
        </div>
        <div class="acts">
          <button class="act" @click="nav.go('therapistCustomerOrders', { id: c.id })">服务订单 <b class="num t-orange">{{ c.n }}</b> <span aria-hidden="true">›</span></button>
          <button class="btn btn-line btn-sm" @click="nav.go('rehabRecord', { id: c.id })">查看档案</button>
        </div>
      </article>
      <p v-if="!shown.length" class="empty t-13 muted">没有匹配的客户</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.search { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px; color: #9aa1ad; background: #fff; border-radius: 20px; }
.search input { height: 100%; font-size: 14px; color: var(--c-ink); background: none; border: 0; outline: none; }
.cus { display: flex; flex-direction: column; gap: 12px; }
.cus-top { display: flex; align-items: center; gap: 12px; }
.acts { display: flex; align-items: center; justify-content: space-between; padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.act { display: flex; align-items: center; gap: 4px; padding: 6px 12px; font-size: 13px; color: var(--c-ink); background: var(--c-primary-soft); border-radius: 16px; transition: opacity 0.15s; }
.act:active { opacity: 0.7; }
.ava { width: 44px; height: 44px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.block { display: block; margin-top: 3px; }
.empty { padding: 60px 0; text-align: center; }
</style>
