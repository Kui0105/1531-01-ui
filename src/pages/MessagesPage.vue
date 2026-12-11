<script setup>
import { inject, reactive, computed } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')

const messages = reactive([
  {
    id: 1, t: '预约到店提醒', icon: 'calendar', tone: 'orange', unread: true, go: 'myBookings',
    d: '预约的膝关节运动康复将于11月05日 14:00 在静安运动康复中心开始。请提前10分钟到店，如需改约/取消请提前1小时在我的订单内进行处理。期待为您服务！',
  },
  {
    id: 2, t: '服务到期提醒', icon: 'clock', tone: 'orange', unread: true, go: 'orderDetail',
    query: { id: 4, no: 'LF202611020018', kind: 'service' },
    d: '尊敬的张女士，您的膝关节运动康复将于2027年02月28日到期，当前剩余2次。为避免权益失效，请尽快到店使用！',
  },
  {
    id: 3, t: '康复复测提醒', icon: 'file', tone: 'blue', unread: false, go: 'rehabRecord',
    d: '尊敬的林间微光，您康复复测时间为11月08日。请按时到店进行复测，如有疑问请联系您的康复师！',
  },
  {
    id: 4, t: '投诉处理结果', icon: 'info', tone: 'blue', unread: false, go: 'complaints',
    d: '尊敬的林间微光，您于11月01日反馈的服务问题我们已处理完毕，给您带来不便深表歉意，如您还有其他问题请联系客服说明！',
  },
  {
    id: 5, t: '生日祝福提醒', icon: 'gift', tone: 'orange', unread: true, go: 'birthday',
    d: '尊敬的林间微光，今天是您的生日，祝您生日快乐；平台为您准备了生日福利，可前往我的-生日福利进行领取！',
  },
])

const unreadCount = computed(() => messages.filter((m) => m.unread).length)

function readAll() {
  if (!unreadCount.value) return nav.toast('暂无未读消息')
  messages.forEach((m) => (m.unread = false))
  nav.toast('已全部标为已读')
}

function open(m) {
  m.unread = false
  nav.go(m.go, m.query)
}
</script>

<template>
  <AppScreen :back="false" tab="messages">
    <template #left>
      <div class="between grow" style="padding-right: 8px">
        <h1 class="page-h">消息中心</h1>
        <button class="read-all t-12" :disabled="!unreadCount" @click="readAll">全部已读</button>
      </div>
    </template>

    <div class="pad stack">
      <p class="summary t-12 muted">
        <template v-if="unreadCount">共 <b class="num">{{ unreadCount }}</b> 条未读消息</template>
        <template v-else>消息已全部读完</template>
      </p>

      <button v-for="m in messages" :key="m.id" class="msg card" :class="{ read: !m.unread }" @click="open(m)">
        <span class="msg-head">
          <span class="msg-ico" :class="m.tone"><Icon :name="m.icon" :size="16" :stroke="2.2" /></span>
          <b class="t-15 grow">{{ m.t }}</b>
          <span v-if="m.unread" class="tag-unread">未读</span>
        </span>
        <span class="msg-body t-13">{{ m.d }}</span>
        <span class="msg-foot">
          <span class="t-12 muted num">2026-11-04 09:30</span>
          <span class="more t-12">查看详情 <Icon name="chevron" :size="12" /></span>
        </span>
      </button>
    </div>
  </AppScreen>
</template>

<style scoped>
.page-h { margin: 0 0 0 8px; font-size: 20px; font-weight: 800; }
.read-all { padding: 5px 12px; color: var(--c-primary-deep); font-weight: 600; background: var(--c-primary-soft, #fff1e3); border-radius: 999px; }
.read-all:disabled { color: #9aa1ad; background: #eef0f4; }
.summary { margin: 0 2px; }
.summary b { color: var(--c-primary-deep); }
.msg { display: flex; flex-direction: column; gap: 8px; width: 100%; padding: 14px; text-align: left; }
.msg-head { display: flex; align-items: center; gap: 10px; }
.msg-ico { display: grid; flex: none; place-items: center; width: 30px; height: 30px; color: #fff; border-radius: 10px; }
.msg-ico.orange { background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep)); }
.msg-ico.blue { background: linear-gradient(150deg, #3d86d6, var(--c-blue) 55%, var(--c-blue-deep)); }
.tag-unread { flex: none; padding: 1px 8px; font-size: 11px; font-weight: 700; line-height: 18px; color: #fff; background: #f0483e; border-radius: 9px; }
.msg-body { line-height: 1.6; color: #4a5262; }
.msg-foot { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; box-shadow: inset 0 1px 0 var(--c-line); }
.more { display: inline-flex; align-items: center; gap: 2px; color: var(--c-blue); font-weight: 600; }
.msg.read .msg-ico { opacity: 0.55; }
.msg.read b, .msg.read .msg-body { color: #8a919d; }
</style>
