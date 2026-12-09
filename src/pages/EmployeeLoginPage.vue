<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const agreed = ref(false)

function authorize() {
  if (!agreed.value) {
    nav.toast('请先阅读并同意用户协议与隐私政策')
    return
  }
  nav.toast('身份验证成功，正在进入工作台')
  nav.replace('employee')
}
</script>

<template>
  <AppScreen title="员工授权登录">
    <div class="pad wrap">
      <section class="head">
        <span class="badge"><Icon name="shield" :size="30" /></span>
        <h1 class="h">员工授权登录</h1>
        <p class="t-13 muted">使用微信授权手机号验证员工身份</p>
      </section>

      <section class="card card-pad note">
        <span class="ni"><Icon name="phone" :size="18" /></span>
        <span>
          <b class="t-14">手机号仅用于身份识别</b>
          <span class="t-12 muted block">授权后将根据手机号进入对应员工工作台（康复师 / 店长）。</span>
        </span>
      </section>

      <div class="actions">
        <label class="agree t-12">
          <button class="check" :class="{ on: agreed }" role="checkbox" :aria-checked="agreed" aria-label="同意协议" @click="agreed = !agreed">
            <Icon v-if="agreed" name="check" :size="11" />
          </button>
          <span class="muted">我已阅读并同意
            <a href="#" @click.prevent="nav.go('userAgreement')">《用户协议》</a>与<a href="#" @click.prevent="nav.go('privacyPolicy')">《隐私政策》</a>
          </span>
        </label>
        <button class="btn btn-primary full" @click="authorize"><Icon name="wechat" :size="18" />授权登录</button>
      </div>
    </div>
  </AppScreen>
</template>

<style scoped>
.wrap { display: flex; flex-direction: column; gap: 20px; min-height: 100%; }
.head { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 28px 0 8px; text-align: center; }
.badge { display: grid; place-items: center; width: 68px; height: 68px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #3a86d6, var(--c-blue)); box-shadow: 0 12px 24px rgba(24, 94, 175, 0.28); }
.h { margin: 6px 0 0; font-size: 22px; font-weight: 800; color: var(--c-ink); }
.note { display: flex; gap: 12px; align-items: flex-start; }
.ni { display: grid; place-items: center; flex: none; width: 34px; height: 34px; color: var(--c-blue); border-radius: 12px; background: var(--c-blue-soft); }
.block { display: block; margin-top: 4px; line-height: 1.6; }
.actions { display: flex; flex-direction: column; gap: 14px; margin-top: auto; padding-bottom: 12px; }
.full { width: 100%; }
.agree { display: flex; align-items: flex-start; gap: 8px; line-height: 1.6; }
.check { display: grid; place-items: center; flex: none; width: 16px; height: 16px; margin-top: 2px; color: #fff; border-radius: 50%; border: 1px solid #c7ccd6; background: #fff; }
.check.on { border-color: var(--c-primary); background: var(--c-primary); }
.agree a { color: var(--c-blue); }
</style>
