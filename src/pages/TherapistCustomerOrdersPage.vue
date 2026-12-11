<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { customers, findCustomer } from '../therapist.js'

const nav = inject('nav')
const route = useRoute()
const customer = computed(() => findCustomer(route.query.id) || customers[0])
const active = (o) => o.used < o.total
</script>

<template>
  <AppScreen title="客户服务订单">
    <div class="pad stack">
      <section class="card card-pad who">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <span class="grow">
          <b class="t-16">{{ customer.name }}</b>
          <span class="t-12 muted block num">{{ customer.phone }}</span>
        </span>
        <button class="btn btn-line btn-sm" @click="nav.go('rehabRecord', { id: customer.id })">查看档案</button>
      </section>

      <article v-for="o in customer.orders" :key="o.id" class="card card-pad order">
        <div
          class="top"
          role="button"
          tabindex="0"
          :aria-label="`查看${o.name}订单详情`"
          @click="nav.go('staffOrderDetail', { order: o.id })"
          @keydown.enter="nav.go('staffOrderDetail', { order: o.id })"
        >
          <img class="cover" :src="o.img" :alt="o.name" />
          <span class="grow info">
            <span class="between"><b class="t-14 ellipsis">{{ o.name }}</b><span class="tag" :class="active(o) ? '' : 'tag-gray'">{{ active(o) ? '使用中' : '已完成' }}</span></span>
            <span class="t-13 num">剩余 <b class="t-orange">{{ o.total - o.used }}</b> / {{ o.total }} 次</span>
            <span class="t-12 muted num">有效期至 {{ o.expiry }}</span>
          </span>
        </div>
        <div class="bar" aria-hidden="true"><i :style="{ width: `${(o.used / o.total) * 100}%` }"></i></div>
        <div class="between foot">
          <span class="t-12 muted num">订单编号 {{ o.id }}</span>
          <button class="btn btn-line btn-sm" @click="nav.go('therapistServiceHistory', { order: o.id })">服务记录</button>
        </div>
      </article>
      <p v-if="!customer.orders.length" class="empty t-13 muted">该客户暂无服务订单</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.who { display: flex; align-items: center; gap: 12px; }
.ava { width: 48px; height: 48px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.block { display: block; margin-top: 3px; }
.order { display: flex; flex-direction: column; gap: 10px; }
.top { display: flex; gap: 12px; cursor: pointer; }
.cover { flex: none; width: 64px; height: 64px; object-fit: cover; border-radius: 12px; }
.info { display: flex; flex-direction: column; justify-content: space-between; gap: 3px; min-width: 0; }
.bar { height: 4px; overflow: hidden; background: #f1f3f6; border-radius: 2px; }
.bar i { display: block; height: 100%; background: var(--c-blue); border-radius: 2px; }
.foot { padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
</style>
