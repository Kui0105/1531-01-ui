<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import ProfileForm from '../components/ProfileForm.vue'

const nav = inject('nav')
const form = ref(null)
</script>

<template>
  <AppScreen title="完善资料">
    <template #footer>
      <button class="btn btn-line" @click="nav.back()">跳过</button>
      <button class="btn btn-primary grow" @click="form.save()">保存</button>
    </template>
    <ProfileForm ref="form" with-source @saved="nav.back()" />
  </AppScreen>
</template>
