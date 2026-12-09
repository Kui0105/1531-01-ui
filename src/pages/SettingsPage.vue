<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const items = [
  { t: '用户资料', go: 'accountSettingsProfile' },
  { t: '用户协议', go: 'userAgreement' },
  { t: '隐私政策', go: 'privacyPolicy' },
  { t: '联系客服', go: 'support' },
]
function logout() {
  nav.toast('已退出登录')
  setTimeout(() => nav.replace('login'), 500)
}
</script>

<template>
  <AppScreen title="设置">
    <div class="pad stack">
      <section class="card cells">
        <button v-for="i in items" :key="i.t" class="cell" @click="nav.go(i.go)">
          <span class="grow">{{ i.t }}</span><Icon name="right" :size="14" />
        </button>
        <div class="cell"><span class="grow">当前版本</span><span class="t-13 muted num">v1.0.0</span></div>
      </section>
      <button class="card cell out" @click="logout">退出登录</button>
    </div>
  </AppScreen>
</template>

<style scoped>
.cell svg { color: #b0b6c0; }
.out { justify-content: center; font-weight: 700; color: #e5483e; }
</style>
