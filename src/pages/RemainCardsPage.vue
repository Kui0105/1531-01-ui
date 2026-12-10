<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const tabs = ['全部', '待服务', '服务中']
const tab = ref('全部')

const orders = [
  { no: 'SV2026110402', date: '2026-11-03', status: '待服务', name: '筋膜放松体验卡', store: '静安运动康复中心', total: 3, used: 0, exp: '2027-02-28', sid: 5, kind: 'service', img: '/assets/cat-relax.png' },
  { no: 'SV2026110403', date: '2026-11-02', status: '服务中', name: '膝关节运动康复', store: '静安运动康复中心', total: 3, used: 1, exp: '2027-05-02', sid: 4, kind: 'service', img: '/assets/service-knee.png' },
  { no: 'EV2026110405', date: '2026-11-04', status: '待服务', name: '运动损伤精准评估', store: '徐汇运动康复中心', total: 1, used: 0, exp: '2027-05-04', sid: 2, kind: 'assess', img: '/assets/service-injury.png' },
  { no: 'EV2026110403', date: '2026-11-02', status: '服务中', name: '青少年儿童营养评估', store: '静安运动康复中心', total: 2, used: 1, exp: '2027-05-02', sid: 3, kind: 'assess', img: '/assets/service-nutrition.png' },
]

const list = computed(() => orders.filter((o) => tab.value === '全部' || o.status === tab.value))
const totalLeft = computed(() => orders.reduce((n, o) => n + o.total - o.used, 0))

const open = (o) => nav.go('orderDetail', { id: o.sid, no: o.no, kind: o.kind })
const book = (o) => nav.go('booking', { id: o.sid, no: o.no, kind: o.kind })
</script>

<template>
  <AppScreen title="剩余卡次">
    <div class="pad stack">
      <section class="sum">
        <span class="t-12">可用剩余次数</span>
        <b class="num">{{ totalLeft }}<small>次</small></b>
        <span class="t-12 o">共 {{ orders.length }} 笔订单可预约 · 次数用完后订单自动完成</span>
      </section>

      <div class="seg" role="tablist" aria-label="订单状态">
        <button v-for="t in tabs" :key="t" role="tab" :aria-selected="tab === t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>

      <article v-for="o in list" :key="o.no" class="card card-pad item">
        <button class="head between" @click="open(o)">
          <span class="t-12 muted num">{{ o.no }}</span>
          <b class="t-13 t-blue">{{ o.status }}</b>
        </button>
        <button class="body" @click="open(o)">
          <span class="thumb cover"><img :src="o.img" :alt="o.name" /></span>
          <span class="grow info">
            <b class="t-14 ellipsis">{{ o.name }}</b>
            <span class="t-12 muted ellipsis">{{ o.store }}</span>
            <span class="t-12 muted num">有效期至 {{ o.exp }}</span>
          </span>
          <span class="left">
            <b class="num">{{ o.total - o.used }}</b>
            <span class="t-12 muted">剩余/{{ o.total }}次</span>
          </span>
        </button>
        <div class="bar" role="progressbar" :aria-valuenow="o.used" :aria-valuemin="0" :aria-valuemax="o.total" :aria-label="`已使用 ${o.used} 次`">
          <i :style="{ width: (o.used / o.total) * 100 + '%' }" />
        </div>
        <div class="acts">
          <span class="t-12 muted">已使用 {{ o.used }} 次</span>
          <span class="row">
            <button class="btn btn-line btn-sm" @click="open(o)">查看订单</button>
            <button class="btn btn-primary btn-sm" @click="book(o)">{{ o.kind === 'assess' ? '预约评估' : '预约服务' }}</button>
          </span>
        </div>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">暂无剩余卡次</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.sum { display: flex; flex-direction: column; gap: 4px; padding: 18px 20px; color: #fff; border-radius: 22px; background: linear-gradient(130deg, var(--c-blue-deep) 0%, var(--c-blue) 70%); box-shadow: 0 16px 30px -16px rgba(15, 63, 122, 0.7); }
.sum b { font-size: 34px; line-height: 1.2; }
.sum small { margin-left: 4px; font-size: 13px; font-weight: 600; }
.o { opacity: 0.8; }
.item { display: flex; flex-direction: column; gap: 10px; }
.head { width: 100%; text-align: left; }
.body { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; }
.cover { flex: none; width: 68px; height: 68px; border-radius: 14px; }
.info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.left { display: flex; flex-direction: column; align-items: flex-end; flex: none; }
.left b { font-size: 24px; line-height: 1; color: var(--c-primary-deep); }
.bar { height: 6px; overflow: hidden; background: var(--c-blue-soft); border-radius: 3px; }
.bar i { display: block; height: 100%; background: var(--c-blue); border-radius: 3px; }
.acts { display: flex; align-items: center; justify-content: space-between; padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
</style>
