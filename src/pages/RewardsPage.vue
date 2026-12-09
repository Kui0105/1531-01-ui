<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const steps = ['分享邀请给好友', '好友注册并完成首单', '双方各得 ¥30 券 + 50 积分']
const friends = [
  { n: '李**', d: '2026-11-12', s: '已完成首单', r: '+¥30 券' },
  { n: '张**', d: '2026-11-05', s: '已注册', r: '待首单' },
]
</script>

<template>
  <AppScreen title="邀请有礼">
    <template #footer>
      <button class="btn btn-line grow" @click="nav.toast('邀请海报已保存到相册')">生成海报</button>
      <button class="btn btn-primary grow" @click="nav.toast('已打开微信分享')"><Icon name="wechat" :size="16" />微信邀请</button>
    </template>
    <div class="pad stack">
      <section class="hero">
        <b class="h">邀请好友一起动起来</b>
        <span class="t-13 o">每成功邀请 1 位好友完成首单，双方各得 ¥30 服务券</span>
        <div class="stats">
          <div><b class="num">2</b><span>已邀请</span></div>
          <div><b class="num">1</b><span>已完成</span></div>
          <div><b class="num">¥30</b><span>已获奖励</span></div>
        </div>
      </section>
      <section class="card card-pad sec">
        <h2 class="sec-title">邀请流程</h2>
        <ol class="flow">
          <li v-for="(s, i) in steps" :key="s"><span class="n num">{{ i + 1 }}</span><span class="t-13">{{ s }}</span></li>
        </ol>
      </section>
      <section class="card card-pad sec">
        <h2 class="sec-title">邀请记录</h2>
        <div v-for="f in friends" :key="f.n" class="between">
          <span><b class="t-14">{{ f.n }}</b><span class="t-12 muted block num">{{ f.d }} · {{ f.s }}</span></span>
          <span class="t-13 t-orange">{{ f.r }}</span>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 8px; padding: 20px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #ffa043, var(--c-primary) 45%, var(--c-primary-deep)); }
.h { font-size: 21px; font-weight: 800; }
.o { opacity: 0.9; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 8px; padding: 12px 0; border-radius: 14px; background: rgba(255, 255, 255, 0.16); }
.stats div { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 12px; }
.stats b { font-size: 19px; }
.flow { display: flex; flex-direction: column; gap: 12px; margin: 0; padding: 0; list-style: none; }
.flow li { display: flex; align-items: center; gap: 10px; }
.n { display: grid; place-items: center; width: 24px; height: 24px; font-size: 12px; font-weight: 700; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 50%; }
.block { display: block; margin-top: 2px; }
</style>
