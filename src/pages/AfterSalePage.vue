<script setup>
import { inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const route = useRoute()
const no = route.query.no || 'SV2026110403'
const kinds = ['仅退款', '退货退款']
const reasons = ['计划有变，暂不需要', '服务体验不满意', '门店/时间不合适', '商品质量问题', '其他']
const kind = ref('仅退款')
const reason = ref('')
const desc = ref('')

function submit() {
  if (!reason.value) return nav.toast('请选择申请原因')
  nav.toast('售后申请已提交')
  setTimeout(() => nav.replace('afterSaleOrders'), 600)
}
</script>

<template>
  <AppScreen title="申请售后">
    <template #footer><button class="btn btn-primary btn-block" @click="submit">提交申请</button></template>
    <div class="pad stack">
      <section class="card card-pad between">
        <span><b class="t-14">膝关节运动康复</b><span class="t-12 muted block num">订单号 {{ no }} · 剩余 2 次未使用</span></span>
        <span class="price"><small>¥</small>656</span>
      </section>
      <section class="card card-pad stack">
        <div class="field">
          <span class="field-label">售后类型<em>*</em></span>
          <div class="chips"><button v-for="k in kinds" :key="k" class="chip" :class="{ 'on-blue': kind === k }" @click="kind = k">{{ k }}</button></div>
        </div>
        <div class="field">
          <span class="field-label">申请原因<em>*</em></span>
          <div class="wrap"><button v-for="r in reasons" :key="r" class="chip" :class="{ 'on-blue': reason === r }" @click="reason = r">{{ r }}</button></div>
        </div>
        <div class="field">
          <span class="field-label">退款金额</span>
          <span class="price"><small>¥</small>656.00</span>
          <span class="t-12 muted">按未使用次数计算，最终以平台审核为准</span>
        </div>
        <label class="field">
          <span class="field-label">问题描述（选填）</span>
          <textarea v-model="desc" class="input" maxlength="200" placeholder="请描述申请售后的具体原因"></textarea>
        </label>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.block { display: block; margin-top: 4px; }
.wrap { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
