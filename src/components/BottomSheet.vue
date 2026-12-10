<script setup>
defineProps({ open: Boolean, title: { type: String, default: '' } })
const emit = defineEmits(['close'])
</script>

<template>
  <transition name="sheet">
    <div v-if="open" class="mask" @click.self="emit('close')">
      <section class="sheet" role="dialog" aria-modal="true" :aria-label="title">
        <header class="head">
          <b class="t-16">{{ title }}</b>
          <button class="x" aria-label="关闭" @click="emit('close')">×</button>
        </header>
        <slot />
      </section>
    </div>
  </transition>
</template>

<style scoped>
.mask { position: absolute; inset: 0; z-index: 60; display: flex; align-items: flex-end; background: rgba(15, 23, 42, 0.42); }
.sheet { display: flex; flex-direction: column; gap: 14px; width: 100%; padding: 18px 16px 30px; background: #fff; border-radius: 20px 20px 0 0; }
.head { display: flex; align-items: center; justify-content: space-between; }
.x { width: 28px; height: 28px; font-size: 22px; line-height: 1; color: #9aa1ad; }
.sheet-enter-active, .sheet-leave-active { transition: opacity 0.2s ease; }
.sheet-enter-active .sheet, .sheet-leave-active .sheet { transition: transform 0.25s ease; }
.sheet-enter-from, .sheet-leave-to { opacity: 0; }
.sheet-enter-from .sheet, .sheet-leave-to .sheet { transform: translateY(100%); }
</style>
