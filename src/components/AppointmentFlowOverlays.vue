<script setup>
import { ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import ScanRedeemSheet from './ScanRedeemSheet.vue'
import Icon from './Icon.vue'

const props = defineProps({ flow: { type: Object, required: true }, toast: { type: Function, required: true } })
const f = props.flow

const file = ref(null)
const sourceOpen = ref(false)
const confirmUpload = ref(false)
const input = ref(null)
watch(f.uploadFor, () => (file.value = null))

function pickSource() {
  sourceOpen.value = false
  input.value?.click()
}
function onFile(e) {
  const picked = e.target.files?.[0]
  e.target.value = ''
  if (!picked) return
  if (!/\.pdf$/i.test(picked.name) || (picked.type && picked.type !== 'application/pdf')) {
    file.value = null
    return props.toast('请选择 PDF 格式文件')
  }
  file.value = picked
}
function askSubmit() {
  if (!file.value) return props.toast('请先选择 PDF 报告')
  confirmUpload.value = true
}
function doSubmit() {
  confirmUpload.value = false
  f.submitUpload(file.value)
}
</script>

<template>
  <ConfirmDialog
    :open="!!f.dialog.value"
    :title="f.dialog.value?.title"
    :message="f.dialog.value?.message"
    :confirm-text="f.dialog.value?.confirmText"
    @cancel="f.dialog.value = null"
    @confirm="f.confirmDialog"
  />
  <ScanRedeemSheet :appointment="f.scanFor.value" @close="f.scanFor.value = null" @confirm="f.confirmRedeem" />

  <BottomSheet :open="!!f.uploadFor.value" title="上传评估报告" @close="f.uploadFor.value = null">
    <template v-if="f.uploadFor.value">
      <p class="t-12 muted">{{ f.uploadFor.value.name }} · {{ f.uploadFor.value.svc }} · 订单 {{ f.uploadFor.value.id }}</p>
      <button class="drop" @click="sourceOpen = true">
        <Icon name="file" :size="22" />
        <b class="t-14">上传评估报告</b>
        <span class="t-12 muted">请上传营养评估报告结果，支持 PDF 格式</span>
      </button>
      <p class="t-12" :class="file ? '' : 'muted'">{{ file ? `已选择：${file.name}` : '尚未选择文件' }}</p>
      <input ref="input" type="file" accept=".pdf,application/pdf" hidden @change="onFile" />
      <button class="btn btn-primary btn-block" @click="askSubmit">提交报告</button>
    </template>
  </BottomSheet>

  <BottomSheet :open="sourceOpen" title="选择上传方式" @close="sourceOpen = false">
    <button class="btn btn-line btn-block" @click="pickSource">从本地上传</button>
    <button class="btn btn-line btn-block" @click="pickSource">微信上传</button>
  </BottomSheet>

  <ConfirmDialog
    :open="confirmUpload"
    title="确认提交报告"
    message="确认上传所选营养评估报告？"
    confirm-text="确认提交"
    @cancel="confirmUpload = false"
    @confirm="doSubmit"
  />
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; }
.field textarea { width: 100%; padding: 10px 12px; font: inherit; font-size: 13px; line-height: 1.5; color: var(--c-ink); background: #f7f9fc; border: 0; border-radius: 12px; resize: none; }
.field textarea:focus { outline: 2px solid var(--c-primary-soft); }
.drop { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 100%; padding: 22px 12px; color: var(--c-blue); background: var(--c-blue-soft); border: 1px dashed var(--c-blue); border-radius: 14px; }
.drop b { color: var(--c-ink); }
p { margin: 0; }
</style>
