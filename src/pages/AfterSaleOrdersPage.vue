<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { afterSales } from '../data.js'

const nav = inject('nav')
const type = ref('服务订单')
const status = ref('全部')
const list = computed(() => afterSales.filter((a) => a.type === type.value && (status.value === '全部' || a.status === status.value)))
const tone = { 售后中: 't-orange', 售后完成: 't-blue', 售后驳回: 'muted' }
</script>

<template>
  <AppScreen title="售后/退款">
    <div class="seg">
      <button v-for="t in ['服务订单', '商品订单']" :key="t" :class="{ on: type === t }" @click="type = t">{{ t }}</button>
    </div>
    <div class="chips pad filters">
      <button v-for="s in ['全部', '售后中', '售后完成', '售后驳回']" :key="s" class="chip" :class="{ 'on-blue': status === s }" @click="status = s">{{ s }}</button>
    </div>
    <div class="pad stack">
      <button v-for="a in list" :key="a.no" class="card card-pad item" @click="nav.go('afterSaleDetail', { no: a.no })">
        <span class="between"><span class="t-12 muted num">{{ a.no }}</span><b class="t-13" :class="tone[a.status]">{{ a.status }}</b></span>
        <b class="t-14">{{ a.name }}</b>
        <span class="t-12 muted">{{ a.desc }}</span>
        <span class="t-12 muted num">申请时间 {{ a.time }}</span>
        <span class="between foot">
          <span class="t-13">申请退款 <b class="t-orange num">¥{{ a.amount.toFixed(2) }}</b></span>
          <span class="t-12 muted row" style="gap: 2px">查看详情<Icon name="right" :size="12" /></span>
        </span>
      </button>
      <p v-if="!list.length" class="empty t-13 muted">暂无售后记录</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.filters { padding-top: 6px; padding-bottom: 14px; }
.item { display: flex; flex-direction: column; gap: 6px; width: 100%; text-align: left; }
.foot { padding-top: 10px; margin-top: 4px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
</style>
