<script setup>
defineProps({
  open: Boolean,
  title: { type: String, default: '' },
  message: { type: String, default: '' },
  confirmText: { type: String, default: '确认' },
  cancelText: { type: String, default: '取消' },
  danger: Boolean,
})
const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <transition name="dlg">
    <div v-if="open" class="mask" @click.self="emit('cancel')">
      <section class="dlg" role="alertdialog" aria-modal="true" :aria-label="title">
        <div class="body">
          <b class="t-16">{{ title }}</b>
          <p v-if="message" class="t-13 muted msg">{{ message }}</p>
          <slot />
        </div>
        <footer class="acts">
          <button class="cancel" @click="emit('cancel')">{{ cancelText }}</button>
          <button class="ok" :class="{ danger }" @click="emit('confirm')">{{ confirmText }}</button>
        </footer>
      </section>
    </div>
  </transition>
</template>

<style scoped>
.mask { position: absolute; inset: 0; z-index: 70; display: flex; align-items: center; justify-content: center; padding: 0 36px; background: rgba(15, 23, 42, 0.45); }
.dlg { width: 100%; overflow: hidden; background: #fff; border-radius: 18px; }
.body { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 24px 20px 20px; text-align: center; }
.msg { line-height: 1.6; white-space: pre-line; }
.acts { display: flex; box-shadow: inset 0 1px 0 var(--c-line); }
.acts button { flex: 1; height: 48px; font-size: 15px; }
.cancel { color: #6b7383; box-shadow: inset -1px 0 0 var(--c-line); }
.ok { font-weight: 700; color: var(--c-primary-deep); }
.ok.danger { color: #e5484d; }
.dlg-enter-active, .dlg-leave-active { transition: opacity 0.2s ease; }
.dlg-enter-active .dlg, .dlg-leave-active .dlg { transition: transform 0.2s ease; }
.dlg-enter-from, .dlg-leave-to { opacity: 0; }
.dlg-enter-from .dlg, .dlg-leave-to .dlg { transform: scale(0.92); }
</style>
