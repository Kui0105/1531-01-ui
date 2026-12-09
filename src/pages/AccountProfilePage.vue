<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import ProfileForm from '../components/ProfileForm.vue'

const nav = inject('nav')
const form = ref(null)
</script>

<template>
  <AppScreen title="用户资料">
    <template #footer><button class="btn btn-primary btn-block" @click="form.save()">保存资料</button></template>
    <ProfileForm ref="form" @saved="nav.back()" />
  </AppScreen>
</template>
