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

  <BottomSheet :open="!!f.noteFor.value" title="填写康复纪要" @close="f.noteFor.value = null">
    <p v-if="f.noteFor.value" class="t-12 muted">{{ f.noteFor.value.name }} · {{ f.noteFor.value.svc }} · {{ f.noteFor.value.dur }}</p>
    <label class="field">
      <span class="t-13"><b>本次康复内容</b> <span class="t-orange">*</span></span>
      <textarea v-model="f.note.value.content" rows="3" maxlength="300" placeholder="记录本次手法、训练动作与客户反馈"></textarea>
    </label>
    <label class="field">
      <span class="t-13"><b>居家训练建议</b></span>
      <textarea v-model="f.note.value.advice" rows="2" maxlength="200" placeholder="选填，同步至客户康复档案"></textarea>
    </label>
    <button class="btn btn-primary btn-block" @click="f.submitNote">提交康复纪要</button>
  </BottomSheet>

  <BottomSheet :open="!!f.summaryFor.value" title="填写康复小结" @close="f.summaryFor.value = null">
    <p v-if="f.summaryFor.value" class="t-12 muted">
      {{ f.summaryFor.value.name }} · {{ f.summaryFor.value.svc }} · 已服务 {{ f.summaryFor.value.used }}/{{ f.summaryFor.value.total }} 次
    </p>
    <label class="field">
      <span class="t-13"><b>阶段康复效果</b> <span class="t-orange">*</span></span>
      <textarea v-model="f.summary.value.progress" rows="3" maxlength="300" placeholder="总结本阶段客户改善情况、功能恢复程度"></textarea>
    </label>
    <label class="field">
      <span class="t-13"><b>后续康复计划</b></span>
      <textarea v-model="f.summary.value.plan" rows="2" maxlength="200" placeholder="选填，建议后续疗程与训练重点"></textarea>
    </label>
    <button class="btn btn-primary btn-block" @click="f.submitSummary">提交康复小结</button>
  </BottomSheet>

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
