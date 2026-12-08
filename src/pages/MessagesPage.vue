<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { coaches } from '../data.js'

const nav = inject('nav')
const kinds = [
  { t: '预约提醒', icon: 'calendar', n: 1, go: 'myBookings' },
  { t: '评估报告', icon: 'file', n: 1, go: 'assessmentReport' },
  { t: '平台公告', icon: 'bell', n: 0, go: 'announcements' },
  { t: '优惠活动', icon: 'gift', n: 1, go: 'products' },
]
const chats = [
  { c: coaches[1], last: '小乐的报告已经出来了，周四我们一起解读一下～', time: '10:24', n: 2 },
  { c: coaches[0], last: '记得每天做 3 组靠墙静蹲，每组 45 秒。', time: '昨天', n: 0 },
  { c: coaches[2], last: '营养方案已发送，可在档案中查看。', time: '12-03', n: 0 },
]
const notes = [
  { t: '预约成功', d: '您已预约 12月10日 14:00 青少年运动脑科学评估，请准时到店。', time: '12-08 09:12', icon: 'check' },
  { t: '报告已生成', d: '王小乐的营养评估报告已生成，点击查看详细分析与建议。', time: '11-28 18:40', icon: 'file' },
]
</script>

<template>
  <AppScreen :back="false" tab="messages">
    <template #left>
      <div class="between grow" style="padding-right: 8px">
        <h1 class="page-h">消息</h1>
        <button class="t-12 muted" @click="nav.toast('已全部标为已读')">全部已读</button>
      </div>
    </template>

    <div class="pad stack-lg">
      <section class="kinds card">
        <button v-for="k in kinds" :key="k.t" class="kind" @click="nav.go(k.go)">
          <span class="kind-ico">
            <Icon :name="k.icon" :size="22" />
            <i v-if="k.n" class="dot-red"></i>
          </span>
          <span class="t-12">{{ k.t }}</span>
        </button>
      </section>

      <button class="ai card" @click="nav.toast('在线客服连接中')">
        <img src="/assets/ip-xiaofan.png" alt="" />
        <span class="grow">
          <b class="t-14">小凡 · 智能客服</b>
          <span class="t-12 muted" style="display: block">24 小时在线，预约、评估问题随时问</span>
        </span>
        <span class="tag tag-pill">在线</span>
      </button>

      <section class="sec">
        <h2 class="sec-title">康复师消息</h2>
        <div class="card">
          <button v-for="ch in chats" :key="ch.c.id" class="chat" @click="nav.go('coach', { id: ch.c.id })">
            <span class="avatar-round"><img :src="ch.c.img" :alt="ch.c.name" /></span>
            <span class="grow">
              <span class="between">
                <b class="t-14">{{ ch.c.name }} <span class="tag tag-blue">{{ ch.c.title }}</span></b>
                <span class="t-12 muted num">{{ ch.time }}</span>
              </span>
              <span class="between" style="margin-top: 4px">
                <span class="t-13 muted ellipsis">{{ ch.last }}</span>
                <span v-if="ch.n" class="unread num">{{ ch.n }}</span>
              </span>
            </span>
          </button>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-title">系统通知</h2>
        <article v-for="n in notes" :key="n.t" class="note card card-pad">
          <div class="between">
            <span class="row t-14"><span class="note-ico"><Icon :name="n.icon" :size="14" :stroke="2.4" /></span><b>{{ n.t }}</b></span>
            <span class="t-12 muted num">{{ n.time }}</span>
          </div>
          <p class="t-13">{{ n.d }}</p>
        </article>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.page-h { margin: 0 0 0 8px; font-size: 20px; font-weight: 800; }
.kinds { display: grid; grid-template-columns: repeat(4, 1fr); padding: 16px 6px; }
.kind { display: flex; flex-direction: column; align-items: center; gap: 8px; color: #4a5262; }
.kind-ico { position: relative; display: grid; place-items: center; width: 48px; height: 48px; color: #fff; border-radius: 16px; background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep)); box-shadow: 0 8px 16px -8px rgba(234, 111, 11, 0.6); }
.kind:nth-child(even) .kind-ico { background: linear-gradient(150deg, #3d86d6, var(--c-blue) 55%, var(--c-blue-deep)); box-shadow: 0 8px 16px -8px rgba(15, 63, 122, 0.6); }
.kind-ico .dot-red { position: absolute; top: -2px; right: -2px; }
.ai { display: flex; align-items: center; gap: 12px; padding: 12px 14px; text-align: left; background: linear-gradient(110deg, var(--c-blue-soft), #fff 75%); }
.ai img { width: 44px; height: auto; }
.chat { display: flex; gap: 12px; width: 100%; padding: 14px; text-align: left; }
.chat + .chat { box-shadow: inset 0 1px 0 var(--c-line); }
.chat .avatar-round { width: 46px; height: 46px; }
.unread { flex: none; min-width: 18px; height: 18px; padding: 0 5px; font-size: 11px; font-weight: 700; line-height: 18px; color: #fff; text-align: center; background: #f0483e; border-radius: 9px; }
.note { display: flex; flex-direction: column; gap: 6px; }
.note p { margin: 0; line-height: 1.6; color: #4a5262; }
.note-ico { display: grid; place-items: center; width: 22px; height: 22px; color: #fff; background: var(--c-blue); border-radius: 50%; }
</style>
