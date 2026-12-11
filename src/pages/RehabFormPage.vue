<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { resolveStaffOrder } from '../staffOrders.js'

const nav = inject('nav')
const route = useRoute()
const isSummary = route.query.kind === 'summary'
const o = computed(() => resolveStaffOrder(route.query))

const cfg = isSummary
  ? { title: '填写康复小结', label: '康复小结', placeholder: '总结本阶段客户改善情况、功能恢复程度及后续康复建议', max: 500 }
  : { title: '填写康复纪要', label: '康复纪要', placeholder: '记录本次康复手法、训练动作、客户反馈及居家训练建议', max: 500 }

const text = ref('')
const confirming = ref(false)
const editable = computed(() => {
  const a = o.value?.raw
  if (!a || a.status !== '服务中') return false
  return isSummary ? !a.summaryDone : true
})

function askSubmit() {
  if (!text.value.trim()) return nav.toast(`请填写${cfg.label}`)
  const a = o.value.raw
  if (!isSummary && a.needSummary && !a.summaryDone) return nav.toast('本疗程已到小结节点，请先填写康复小结')
  confirming.value = true
}

function submit() {
  confirming.value = false
  const a = o.value.raw
  if (isSummary) {
    a.summaryDone = true
    nav.toast('康复小结已提交，已同步至客户康复档案')
  } else {
    a.status = a.redeemed ? '已完成' : '待核销'
    nav.toast(a.redeemed ? '康复纪要已提交，服务已完成' : '康复纪要已提交，请扫码核销订单')
  }
  setTimeout(() => nav.back(), 500)
}
</script>

<template>
  <AppScreen :title="cfg.title">
    <template v-if="o && editable" #footer>
      <button class="btn btn-primary btn-block" @click="askSubmit">提交{{ cfg.label }}</button>
    </template>

    <div class="pad stack">
      <template v-if="o">
        <section class="card card-pad head">
          <img class="cover" :src="o.img" :alt="o.svc" />
          <div class="info">
            <b class="t-14 ellipsis">{{ o.svc }}</b>
            <span class="t-12 muted">客户：{{ o.customer }} · {{ o.coach }}</span>
            <span class="t-12 muted num">订单号 {{ o.id }} · 已服务 {{ o.used }}/{{ o.total }} 次</span>
          </div>
        </section>

        <section v-if="editable" class="card card-pad">
          <label class="field">
            <span class="field-label">{{ cfg.label }} <span class="t-orange">*</span></span>
            <textarea v-model="text" class="input area" :maxlength="cfg.max" :placeholder="cfg.placeholder"></textarea>
            <span class="t-12 muted count num">{{ text.length }}/{{ cfg.max }}</span>
          </label>
        </section>
        <p v-else class="card card-pad t-13 muted">该订单当前无需填写{{ cfg.label }}</p>
      </template>
      <p v-else class="card card-pad t-13 muted">未找到对应订单</p>
    </div>

    <template #overlay>
      <ConfirmDialog
        :open="confirming"
        :title="`确认提交${cfg.label}？`"
        :message="isSummary ? '提交后将同步至客户康复档案，不可修改。' : '提交后将同步至客户康复档案，不可修改，并进入待核销流程。'"
        confirm-text="确认提交"
        @cancel="confirming = false"
        @confirm="submit"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.head { display: flex; gap: 12px; }
.cover { flex: none; width: 64px; height: 64px; object-fit: cover; border-radius: 12px; }
.info { display: flex; flex: 1; flex-direction: column; justify-content: center; gap: 3px; min-width: 0; line-height: 1.4; }
.area { min-height: 200px; line-height: 1.6; resize: none; }
.count { align-self: flex-end; }
</style>
