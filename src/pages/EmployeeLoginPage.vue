<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BottomSheet from '../components/BottomSheet.vue'
import Icon from '../components/Icon.vue'
import { employeePhones, loginEmployee } from '../employee.js'

const nav = inject('nav')
const agreed = ref(false)
const agreeOpen = ref(false)
const chooserOpen = ref(false)
const selected = ref('')

function authorize() {
  if (!agreed.value) {
    agreeOpen.value = true
    return
  }
  openChooser()
}
function openChooser() {
  selected.value = ''
  chooserOpen.value = true
}
function agreeAndContinue() {
  agreed.value = true
  agreeOpen.value = false
  openChooser()
}
function confirm() {
  const staff = employeePhones.find((p) => p.phone === selected.value)
  if (!staff) return nav.toast('请选择要授权的手机号')
  loginEmployee(staff.phone)
  chooserOpen.value = false
  nav.toast(`已授权登录：${staff.kind}`)
  nav.replace(staff.home)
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
          <span class="t-12 muted block">授权后将根据手机号进入对应员工工作台，不同身份展示对应的工作内容。</span>
        </span>
      </section>

      <section class="card card-pad roles" aria-label="可识别的员工身份">
        <span v-for="r in ['康复师', '普通店长', '技术型店长', '康复师Ⅱ']" :key="r" class="role-chip">{{ r }}</span>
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

    <template #overlay>
      <BottomSheet :open="agreeOpen" title="用户协议与隐私政策" @close="agreeOpen = false">
        <p class="t-13 muted lh">员工授权登录前请阅读并同意《用户协议》与《隐私政策》。</p>
        <div class="grid2">
          <button class="btn btn-line" @click="agreeOpen = false">取消</button>
          <button class="btn btn-primary" @click="agreeAndContinue">同意并继续</button>
        </div>
      </BottomSheet>

      <BottomSheet :open="chooserOpen" title="选择微信手机号" @close="chooserOpen = false">
        <p class="t-12 muted">“乐凡乐享”申请获取你的手机号，请选择用于登录的号码</p>
        <div class="phones" role="radiogroup" aria-label="微信绑定手机号">
          <button
            v-for="p in employeePhones"
            :key="p.phone"
            class="opt"
            :class="{ on: selected === p.phone }"
            role="radio"
            :aria-checked="selected === p.phone"
            @click="selected = p.phone"
          >
            <span class="radio" aria-hidden="true"><Icon v-if="selected === p.phone" name="check" :size="11" /></span>
            <span class="grow">
              <b class="t-15 num">{{ p.phone }}</b>
              <small class="t-12 muted block">微信授权手机号 · {{ p.store }}</small>
            </span>
            <span class="tag" :class="p.role === '店长' ? '' : 'tag-blue'">{{ p.kind }}</span>
          </button>
        </div>
        <button class="btn btn-primary full" :disabled="!selected" @click="confirm">授权并登录</button>
      </BottomSheet>
    </template>
  </AppScreen>
</template>

<style scoped>
.wrap { display: flex; flex-direction: column; gap: 16px; min-height: 100%; }
.head { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 28px 0 8px; text-align: center; }
.badge { display: grid; place-items: center; width: 68px; height: 68px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #3a86d6, var(--c-blue)); box-shadow: 0 12px 24px rgba(24, 94, 175, 0.28); }
.h { margin: 6px 0 0; font-size: 22px; font-weight: 800; color: var(--c-ink); }
.note { display: flex; gap: 12px; align-items: flex-start; }
.ni { display: grid; place-items: center; flex: none; width: 34px; height: 34px; color: var(--c-blue); border-radius: 12px; background: var(--c-blue-soft); }
.block { display: block; margin-top: 4px; line-height: 1.6; }
.roles { display: flex; flex-wrap: wrap; gap: 8px; }
.role-chip { padding: 4px 10px; font-size: 12px; color: #4b5565; background: #f3f5f8; border-radius: 999px; }
.actions { display: flex; flex-direction: column; gap: 14px; margin-top: auto; padding-bottom: 12px; }
.full { width: 100%; }
.agree { display: flex; align-items: flex-start; gap: 8px; line-height: 1.6; }
.check { display: grid; place-items: center; flex: none; width: 16px; height: 16px; margin-top: 2px; color: #fff; border-radius: 50%; border: 1px solid #c7ccd6; background: #fff; }
.check.on { border-color: var(--c-primary); background: var(--c-primary); }
.agree a { color: var(--c-blue); }
.lh { margin: 0; line-height: 1.6; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.phones { display: flex; flex-direction: column; gap: 8px; }
.opt { display: flex; align-items: center; gap: 12px; padding: 12px; text-align: left; border: 1px solid var(--c-line); border-radius: 14px; background: #fff; }
.opt.on { border-color: var(--c-primary); background: #fff8f1; }
.radio { display: grid; place-items: center; flex: none; width: 18px; height: 18px; color: #fff; border: 1px solid #c7ccd6; border-radius: 50%; }
.opt.on .radio { border-color: var(--c-primary); background: var(--c-primary); }
.btn:disabled { opacity: 0.45; }
</style>
