<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const faqs = ['如何改约或取消预约？', '多次卡如何核销与查询剩余次数？', '退款多久到账？', '评估报告在哪里查看？']
</script>

<template>
  <AppScreen title="联系客服">
    <div class="pad stack">
      <section class="card cells">
        <button class="cell" @click="nav.toast('正在接入官方在线客服')">
          <span class="ci"><Icon name="headset" :size="20" /></span>
          <span class="grow"><b class="t-14">在线客服</b><span class="t-12 muted block">官方在线客服</span></span>
          <Icon name="right" :size="14" />
        </button>
        <a class="cell" href="tel:02155556818">
          <span class="ci blue"><Icon name="phone" :size="20" /></span>
          <span class="grow"><b class="t-14">电话客服</b><span class="t-12 muted block num">021-5555-6818 · 工作日 09:00–18:00</span></span>
          <Icon name="right" :size="14" />
        </a>
      </section>
      <section class="card card-pad sec">
        <h2 class="sec-title">常见问题</h2>
        <button v-for="q in faqs" :key="q" class="between t-14 faq" @click="nav.toast('已为你打开在线客服')">{{ q }}<Icon name="right" :size="14" /></button>
      </section>
      <button class="card cell" @click="nav.go('complaints')">
        <span class="grow t-14">对服务不满意？提交投诉反馈</span><Icon name="right" :size="14" />
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.ci { display: grid; place-items: center; flex: none; width: 40px; height: 40px; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 12px; }
.ci.blue { color: var(--c-blue); background: var(--c-blue-soft); }
.block { display: block; margin-top: 3px; }
.faq { width: 100%; padding: 6px 0; text-align: left; }
.cell > svg:last-child, .faq svg { color: #b0b6c0; }
</style>
