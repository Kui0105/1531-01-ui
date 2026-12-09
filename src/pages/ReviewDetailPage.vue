<script setup>
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'

const route = useRoute()
const name = route.query.name || '膝关节运动康复'
const spec = route.query.spec || '50 分钟 × 1 次'
const score = Number(route.query.score || 9)
</script>

<template>
  <AppScreen title="评价详情">
    <div class="pad stack">
      <section class="card card-pad stack">
        <div class="row">
          <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
          <span class="grow"><b class="t-14">林间微光</b><span class="t-12 muted block">{{ name }} · {{ spec }}</span></span>
          <b class="sc num">{{ score }}<small> / 10</small></b>
        </div>
        <p class="t-14 txt">林教练非常专业，评估很细致，孩子训练后膝盖不适明显缓解，回家也给了详细的训练建议，会继续来。</p>
        <span class="t-12 muted num">2026-11-02 19:02</span>
      </section>
      <section class="card card-pad reply">
        <b class="t-13">门店回复</b>
        <p class="t-13">感谢您的认可！我们会持续跟进孩子的康复进度，期待下次见面。</p>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.ava { width: 40px; height: 40px; background: var(--c-blue-soft); }
.ava img { object-fit: contain; }
.block { display: block; margin-top: 3px; }
.sc { font-size: 22px; color: var(--c-primary-deep); }
.sc small { font-size: 12px; color: #8a93a3; }
.txt { margin: 0; line-height: 1.7; }
.reply { display: flex; flex-direction: column; gap: 6px; background: #f7f9fc; box-shadow: none; }
.reply p { margin: 0; line-height: 1.6; color: #4a5262; }
</style>
