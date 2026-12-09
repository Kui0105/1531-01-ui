<script setup>
import { inject, reactive } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({ withSource: { type: Boolean, default: false } })
const emit = defineEmits(['saved'])
const nav = inject('nav')
const sources = ['朋友转介', '赛事渠道', '抖音', '小红书', '美团', '视频号', '其他']
const form = reactive({ nick: '林间微光', name: '', gender: '', birth: '', source: '' })

function useWechat(field) {
  if (field === 'nick') form.nick = '林间微光'
  nav.toast(field === 'nick' ? '已使用微信昵称' : '已使用微信头像')
}
function save() {
  if (!form.name.trim()) return nav.toast('请填写姓名')
  if (props.withSource && !form.source) return nav.toast('请选择来源')
  nav.toast('资料已保存')
  emit('saved')
}
defineExpose({ save })
</script>

<template>
  <div class="pad stack">
    <section class="card card-pad ava-row">
      <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="当前头像" /></span>
      <span class="row">
        <button class="btn btn-ghost btn-sm" @click="nav.toast('请选择本地图片')">上传头像</button>
        <button class="btn btn-line btn-sm" @click="useWechat('avatar')"><Icon name="wechat" :size="14" />微信头像</button>
      </span>
    </section>
    <section class="card card-pad stack">
      <label class="field">
        <span class="field-label between">昵称<button class="t-12 t-blue" @click.prevent="useWechat('nick')">使用微信昵称</button></span>
        <input v-model="form.nick" class="input" maxlength="20" />
      </label>
      <label class="field"><span class="field-label">姓名<em>*</em></span><input v-model="form.name" class="input" placeholder="请输入真实姓名" /></label>
      <div class="field">
        <span class="field-label">性别</span>
        <div class="chips"><button v-for="g in ['女', '男', '其他']" :key="g" class="chip" :class="{ 'on-blue': form.gender === g }" @click="form.gender = g">{{ g }}</button></div>
      </div>
      <label class="field"><span class="field-label">出生日期</span><input v-model="form.birth" class="input num" type="date" /></label>
      <div v-if="withSource" class="field">
        <span class="field-label">来源<em>*</em></span>
        <div class="wrap"><button v-for="s in sources" :key="s" class="chip" :class="{ 'on-blue': form.source === s }" @click="form.source = s">{{ s }}</button></div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ava-row { display: flex; align-items: center; justify-content: space-between; }
.ava { width: 60px; height: 60px; background: #fff; box-shadow: 0 0 0 2px var(--c-line); }
.ava img { object-fit: contain; padding-top: 4px; }
.wrap { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
