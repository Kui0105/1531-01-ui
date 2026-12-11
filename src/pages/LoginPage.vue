<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { session } from '../session.js'

const nav = inject('nav')
const agreed = ref(false)
const agreeOpen = ref(false)

function acceptAgreement() {
  agreed.value = true
  agreeOpen.value = false
}

function login() {
  if (!agreed.value) {
    agreeOpen.value = true
    return
  }
  session.loggedIn = true
  nav.toast('授权登录成功')
  if (session.profileDone) nav.replace('home')
  else nav.replace('profile', { from: 'login' })
}
</script>

<template>
  <AppScreen title="授权登录" bg="soft">
    <div class="login pad">
      <div class="hero fade-up">
        <span class="logo"><img src="/assets/icons/icon-rehab-white.png" alt="" /></span>
        <h1>了凡乐享</h1>
        <p class="muted t-14">专业运动康复 · 科学守护成长</p>
      </div>

      <div class="perm card card-pad fade-up" style="--d: 120ms">
        <p class="perm-title">小程序将获取以下权限</p>
        <ul>
          <li><Icon name="user" :size="16" />获取你的公开信息（昵称、头像）</li>
          <li><Icon name="phone" :size="16" />获取你绑定的手机号，用于预约通知</li>
          <li><Icon name="pin" :size="16" />获取你的位置，推荐附近门店</li>
        </ul>
      </div>

      <div class="actions fade-up" style="--d: 220ms">
        <button class="btn btn-primary btn-block" @click="login">
          <Icon name="wechat" :size="20" />
          微信一键登录
        </button>
        <button class="later t-13 muted" @click="nav.replace('home')">暂不登录，先逛逛</button>
      </div>

      <label class="agree t-12">
        <button class="check" :class="{ on: agreed }" role="checkbox" :aria-checked="agreed" aria-label="同意协议" @click="agreed = !agreed">
          <Icon name="check" :size="12" :stroke="3" />
        </button>
        <span class="muted">我已阅读并同意<a>《用户服务协议》</a>和<a>《隐私政策》</a>，并授权健康信息用于康复评估</span>
      </label>
    </div>

    <template #overlay>
      <ConfirmDialog
        :open="agreeOpen"
        title="用户协议与隐私政策"
        message="登录前请阅读并同意《用户服务协议》和《隐私政策》，并授权健康信息用于康复评估。"
        cancel-text="取消"
        confirm-text="同意"
        @cancel="agreeOpen = false"
        @confirm="acceptAgreement"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.login { display: flex; flex-direction: column; gap: 22px; padding-top: 28px; }
.hero { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
.hero h1 { margin: 6px 0 0; font-size: 24px; font-weight: 800; letter-spacing: 0.08em; color: var(--c-blue-deep); }
.hero p { margin: 0; }
.logo {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 24px;
  background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep));
  box-shadow: 0 0 0 6px rgba(255, 160, 67, 0.16), 0 14px 28px -8px rgba(253, 120, 20, 0.6);
}
.logo img { width: 38px; height: 38px; }
.perm-title { margin: 0 0 10px; font-size: 14px; font-weight: 700; }
.perm ul { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.perm li { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #4a5262; }
.perm li svg { color: var(--c-blue); flex: none; }
.actions { display: flex; flex-direction: column; gap: 12px; }
.later { align-self: center; padding: 4px 8px; }
.agree { display: flex; align-items: flex-start; gap: 8px; line-height: 1.6; }
.agree .check { width: 16px; height: 16px; margin-top: 2px; }
.agree a { color: var(--c-blue); }
</style>
