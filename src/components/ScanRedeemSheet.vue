<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({ appointment: { type: Object, default: null } })
const emit = defineEmits(['close', 'confirm'])

const phase = ref('camera')
const torch = ref(false)
let timer

watch(
  () => props.appointment,
  (a) => {
    clearTimeout(timer)
    if (!a) return
    phase.value = 'camera'
    torch.value = false
    timer = setTimeout(() => (phase.value = 'detected'), 1800)
  },
)
onBeforeUnmount(() => clearTimeout(timer))

function scanNow() {
  clearTimeout(timer)
  phase.value = 'recognizing'
  timer = setTimeout(() => (phase.value = 'success'), 900)
}
function close() {
  clearTimeout(timer)
  emit('close')
}
</script>

<template>
  <transition name="scan">
    <div v-if="appointment" class="scan" role="dialog" aria-modal="true" aria-label="扫码核销">
      <header class="bar">
        <button class="close" aria-label="关闭扫码" @click="close">×</button>
        <b class="t-16">扫码核销</b>
        <span class="placeholder" aria-hidden="true"></span>
      </header>

      <template v-if="phase !== 'success'">
        <div class="viewport">
          <div class="frame" :class="{ hit: phase !== 'camera' }">
            <img class="qr" :class="{ show: phase !== 'camera' }" src="/assets/qr-code.png" alt="客户出示的核销码" />
            <i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>
            <span v-if="phase !== 'recognizing'" class="line"></span>
          </div>
          <p class="hint t-13" aria-live="polite">
            {{ phase === 'camera' ? '正在调用摄像头，请将客户核销码放入框内' : phase === 'detected' ? '已识别到核销码' : '识别中，请稍候…' }}
          </p>
          <button class="torch t-12" :class="{ on: torch }" :aria-pressed="torch" @click="torch = !torch">
            {{ torch ? '关闭手电筒' : '轻触照亮' }}
          </button>
        </div>

        <section class="info">
          <div class="row-i"><span class="muted t-12">订单号</span><b class="num t-13">{{ appointment.id }}</b></div>
          <div class="row-i"><span class="muted t-12">服务项目</span><b class="t-13">{{ appointment.svc }} · {{ appointment.dur }}</b></div>
          <div class="row-i"><span class="muted t-12">客户 / 剩余次数</span><b class="num t-13">{{ appointment.name }} · {{ appointment.total - appointment.used }} / {{ appointment.total }} 次</b></div>
          <button class="btn btn-primary btn-block" :disabled="phase === 'recognizing'" @click="scanNow">
            {{ phase === 'recognizing' ? '识别中…' : '模拟扫描并确认核销' }}
          </button>
        </section>
      </template>

      <section v-else class="done">
        <span class="ok" aria-hidden="true"></span>
        <b class="t-18">核销成功</b>
        <p class="t-13 muted">{{ appointment.name }} · {{ appointment.svc }}</p>
        <p class="t-12 muted num">订单 {{ appointment.id }} · 核销后剩余 {{ Math.max(appointment.total - appointment.used - 1, 0) }} / {{ appointment.total }} 次</p>
        <button class="btn btn-primary btn-block" @click="emit('confirm')">完成</button>
      </section>
    </div>
  </transition>
</template>

<style scoped>
.scan { position: absolute; inset: 0; z-index: 80; display: flex; flex-direction: column; color: #fff; background: #0e141d; }
.bar { display: flex; align-items: center; justify-content: space-between; padding: 54px 16px 12px; }
.close, .placeholder { width: 32px; height: 32px; }
.close { font-size: 24px; line-height: 1; color: #fff; border-radius: 50%; background: rgba(255, 255, 255, 0.12); }
.viewport { display: flex; flex: 1; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
.frame { position: relative; display: grid; place-items: center; width: 220px; height: 220px; overflow: hidden; border-radius: 6px; background: rgba(255, 255, 255, 0.04); }
.qr { width: 170px; height: 170px; object-fit: contain; padding: 10px; background: #fff; border-radius: 6px; opacity: 0.15; filter: blur(2px); transition: opacity 0.4s, filter 0.4s; }
.qr.show { opacity: 1; filter: none; }
.c { position: absolute; width: 24px; height: 24px; border: 3px solid var(--c-primary); }
.tl { top: 0; left: 0; border-right: 0; border-bottom: 0; }
.tr { top: 0; right: 0; border-left: 0; border-bottom: 0; }
.bl { bottom: 0; left: 0; border-right: 0; border-top: 0; }
.br { right: 0; bottom: 0; border-left: 0; border-top: 0; }
.frame.hit .c { border-color: #3ddc97; }
.line { position: absolute; left: 10px; right: 10px; top: 0; height: 2px; background: var(--c-primary); box-shadow: 0 0 12px 2px rgba(253, 139, 39, 0.7); animation: sweep 2s ease-in-out infinite; }
@keyframes sweep { 0% { top: 6%; } 50% { top: 92%; } 100% { top: 6%; } }
@media (prefers-reduced-motion: reduce) { .line { animation: none; top: 50%; } }
.hint { color: rgba(255, 255, 255, 0.82); }
.torch { padding: 6px 14px; color: rgba(255, 255, 255, 0.8); border: 1px solid rgba(255, 255, 255, 0.25); border-radius: 999px; }
.torch.on { color: var(--c-ink); background: #fff; }
.info { display: flex; flex-direction: column; gap: 10px; padding: 18px 16px 34px; color: var(--c-ink); background: #fff; border-radius: 20px 20px 0 0; }
.row-i { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.done { display: flex; flex: 1; flex-direction: column; align-items: center; justify-content: center; gap: 8px; margin-top: auto; padding: 0 24px 40px; color: var(--c-ink); background: #fff; border-radius: 20px 20px 0 0; }
.done .muted { margin: 0; }
.done .btn { margin-top: 20px; }
.ok { position: relative; width: 64px; height: 64px; margin-bottom: 8px; border-radius: 50%; background: var(--c-primary-soft); }
.ok::after { content: ''; position: absolute; left: 22px; top: 16px; width: 14px; height: 26px; border: solid var(--c-primary-deep); border-width: 0 4px 4px 0; transform: rotate(45deg); }
.scan-enter-active, .scan-leave-active { transition: opacity 0.25s, transform 0.25s; }
.scan-enter-from, .scan-leave-to { opacity: 0; transform: translateY(24px); }
</style>
