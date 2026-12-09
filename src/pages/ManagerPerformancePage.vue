<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const months = ['2026-12', '2026-11', '2026-10']
const month = ref(0)
const staff = [
  { name: '王店长', lv: '店长Ⅴ级', grade: 'S', sat: 4.9 },
  { name: '林教练', lv: '高级康复师Ⅲ', grade: 'A', sat: 4.9 },
  { name: '赵教练', lv: '高级康复师Ⅱ', grade: 'B', sat: 4.8 },
  { name: '陈教练', lv: '高级康复师Ⅱ', grade: 'A', sat: 4.9 },
]
</script>

<template>
  <AppScreen title="绩效" tab="managerPerformance" role="manager" :back="false">
    <div class="pad stack">
      <section class="card card-pad between">
        <span class="t-13 muted">统计月份</span>
        <button class="row month num" @click="month = (month + 1) % months.length">{{ months[month] }} <Icon name="right" :size="12" /></button>
      </section>
      <section class="card card-pad">
        <div class="between"><h2 class="sec-title">人员绩效</h2><span class="t-12 muted">静安运动康复中心</span></div>
        <button v-for="s in staff" :key="s.name" class="row person" @click="nav.go('therapistPerformance')">
          <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
          <span class="grow"><b class="t-14">{{ s.name }}</b> <span class="t-12 muted">{{ s.lv }}</span><span class="t-12 muted block">绩效等级 {{ s.grade }} · 满意度 {{ s.sat }}</span></span>
          <b class="grade num" :class="`g-${s.grade}`">{{ s.grade }}</b>
          <Icon name="right" :size="14" />
        </button>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.month { gap: 4px; font-weight: 700; color: var(--c-ink); }
.person { gap: 12px; width: 100%; padding: 12px 0; text-align: left; box-shadow: inset 0 -1px 0 var(--c-line); }
.person:last-child { box-shadow: none; padding-bottom: 0; }
.person > svg { color: #b0b6c0; }
.ava { width: 40px; height: 40px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.block { display: block; margin-top: 3px; }
.grade { display: grid; place-items: center; width: 30px; height: 30px; font-size: 15px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 10px; }
.grade.g-S { color: #fff; background: var(--c-primary); }
.grade.g-B { color: #6b7383; background: #f1f3f6; }
</style>
