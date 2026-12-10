<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import ProfileForm from '../components/ProfileForm.vue'
import { session } from '../session.js'

const nav = inject('nav')
const route = useRoute()
const form = ref(null)
const fromLogin = computed(() => route.query.from === 'login')

function finish() {
  session.profileDone = true
  if (fromLogin.value) {
    if (!session.newCouponClaimed) session.newCouponPending = true
    nav.replace('home')
  } else {
    nav.back()
  }
}
</script>

<template>
  <AppScreen title="完善资料" :back="!fromLogin">
    <template #footer>
      <button class="btn btn-line" @click="finish">跳过</button>
      <button class="btn btn-primary grow" @click="form.save()">{{ fromLogin ? '保存并进入首页' : '保存' }}</button>
    </template>
    <div v-if="fromLogin" class="pad intro">
      <p class="intro-step">STEP 2 / 2</p>
      <h1 class="intro-title">完善个人资料</h1>
      <p class="t-13 muted">完善资料后可领取新人专享优惠券，并获得更精准的康复建议</p>
    </div>
    <ProfileForm ref="form" with-source @saved="finish" />
  </AppScreen>
</template>

<style scoped>
.intro { display: flex; flex-direction: column; gap: 4px; padding-top: 8px; padding-bottom: 0; }
.intro p { margin: 0; }
.intro-step { font: 700 12px/1 var(--font-num); letter-spacing: 0.14em; color: var(--c-primary); }
.intro-title { margin: 6px 0 2px; font-size: 22px; font-weight: 800; color: var(--c-blue-deep); }
</style>
