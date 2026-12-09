<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const companies = ['顺丰速运', '中通快递', '圆通速递', '京东物流', '邮政 EMS']
const company = ref('')
const trackNo = ref('')
const phone = ref('')

function submit() {
  if (!company.value || !trackNo.value.trim()) return nav.toast('请填写物流公司与运单号')
  nav.toast('退货物流已提交')
  setTimeout(() => nav.back(), 600)
}
</script>

<template>
  <AppScreen title="填写退货物流">
    <template #footer><button class="btn btn-primary btn-block" @click="submit">提交物流信息</button></template>
    <div class="pad stack">
      <section class="card card-pad addr">
        <b class="t-14">退货地址</b>
        <span class="t-13">了凡乐享售后组 · 021-5555-6818</span>
        <span class="t-12 muted">上海市静安区南京西路 1288 号 3 层</span>
      </section>
      <section class="card card-pad stack">
        <div class="field">
          <span class="field-label">物流公司<em>*</em></span>
          <div class="wrap"><button v-for="c in companies" :key="c" class="chip" :class="{ 'on-blue': company === c }" @click="company = c">{{ c }}</button></div>
        </div>
        <label class="field"><span class="field-label">运单号<em>*</em></span><input v-model="trackNo" class="input num" placeholder="请输入运单号" /></label>
        <label class="field"><span class="field-label">联系电话</span><input v-model="phone" class="input num" type="tel" placeholder="选填" /></label>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.addr { display: flex; flex-direction: column; gap: 4px; }
.wrap { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
