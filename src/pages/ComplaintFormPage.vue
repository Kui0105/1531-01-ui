<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const stores = ['静安运动康复中心', '徐汇运动康复中心']
const types = ['服务体验', '预约安排', '环境设施', '其他']
const store = ref(stores[0])
const therapists = {
  静安运动康复中心: ['林教练', '赵教练', '陈教练'],
  徐汇运动康复中心: ['陈教练', '周教练'],
}
const therapist = ref('')
function pickStore(s) {
  store.value = s
  if (!therapists[s].includes(therapist.value)) therapist.value = ''
}
const picked = ref([])
const content = ref('')
const photos = ref(0)

function toggle(t) {
  picked.value = picked.value.includes(t) ? picked.value.filter((x) => x !== t) : [...picked.value, t]
}
function submit() {
  if (!picked.value.length) return nav.toast('请选择投诉类型')
  if (content.value.trim().length < 5) return nav.toast('投诉内容至少 5 个字')
  nav.toast('投诉已提交，我们会尽快处理')
  setTimeout(() => nav.back(), 600)
}
</script>

<template>
  <AppScreen title="新增投诉">
    <template #footer><button class="btn btn-primary btn-block" @click="submit">提交投诉</button></template>
    <div class="pad stack">
      <section class="card card-pad stack">
        <div class="field">
          <span class="field-label">投诉门店<em>*</em></span>
          <div class="wrap"><button v-for="s in stores" :key="s" class="chip" :class="{ 'on-blue': store === s }" @click="pickStore(s)">{{ s }}</button></div>
        </div>
        <label class="field">
          <span class="field-label">投诉康复师（选填）</span>
          <select v-model="therapist" class="input">
            <option value="">请选择康复师</option>
            <option v-for="t in therapists[store]" :key="t">{{ t }}</option>
          </select>
        </label>
        <div class="field">
          <span class="field-label">投诉类型（可多选）<em>*</em></span>
          <div class="wrap"><button v-for="t in types" :key="t" class="chip" :class="{ 'on-blue': picked.includes(t) }" :aria-pressed="picked.includes(t)" @click="toggle(t)">{{ t }}</button></div>
        </div>
        <label class="field"><span class="field-label">投诉内容<em>*</em></span><textarea v-model="content" class="input" maxlength="300" placeholder="请详细描述遇到的问题"></textarea></label>
        <div class="field">
          <span class="field-label">添加图片凭证（选填，最多 3 张）</span>
          <div class="row">
            <span v-for="p in photos" :key="p" class="ph"><Icon name="check" :size="18" /></span>
            <button v-if="photos < 3" class="ph add" aria-label="添加图片" @click="photos++"><Icon name="plus" :size="20" /></button>
          </div>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.wrap { display: flex; flex-wrap: wrap; gap: 8px; }
.ph { display: grid; place-items: center; width: 72px; height: 72px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 12px; }
.ph.add { color: #9aa1ad; background: #f5f7fa; outline: 1px dashed #c9ced6; outline-offset: -1px; }
</style>
