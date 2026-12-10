<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 26 },
})

const GEAR = 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z'

const ICONS = {
  orders: {
    acc: '<rect x="5" y="4.5" width="14" height="16.5" rx="3"/>',
    line: '<rect x="5" y="4.5" width="14" height="16.5" rx="3"/><rect x="9" y="2.8" width="6" height="3.4" rx="1.2"/><path d="M8.6 10.5h6.8M8.6 14h6.8M8.6 17.5h4"/>',
  },
  bookings: {
    acc: '<path d="M3.5 8a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v1.5h-17Z"/>',
    line: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="m9 14.6 2 2 4-4"/>',
  },
  archive: {
    acc: '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.6l2 2.2H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18Z"/>',
    line: '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.6l2 2.2H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18Z"/><path d="M7 14.2h2.2l1.4-2.6 2.2 4.6 1.5-2H17"/>',
  },
  aftersale: {
    acc: '<path d="M12 3 5 5.8v5.4c0 4.4 3 8 7 9.3 4-1.3 7-4.9 7-9.3V5.8Z"/>',
    line: '<path d="M12 3 5 5.8v5.4c0 4.4 3 8 7 9.3 4-1.3 7-4.9 7-9.3V5.8Z"/><path d="M9.6 10.5h4a2 2 0 0 1 0 4H10.2"/><path d="m11.2 8.8-1.6 1.7 1.6 1.7"/>',
  },
  coupon: {
    acc: '<path d="M14.5 6h4a2 2 0 0 1 2 2v1.6a2.4 2.4 0 0 0 0 4.8V16a2 2 0 0 1-2 2h-4Z"/>',
    line: '<path d="M3.5 8a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1.6a2.4 2.4 0 0 0 0 4.8V16a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-1.6a2.4 2.4 0 0 0 0-4.8Z"/><path d="M14.5 6.6v1.3M14.5 11.35v1.3M14.5 16.1v1.3"/><path d="m7.6 14.4 3.2-4.8"/><circle cx="7.9" cy="9.9" r=".7"/><circle cx="10.5" cy="14.1" r=".7"/>',
  },
  invite: {
    acc: '<rect x="4" y="8.5" width="16" height="4" rx="1.5"/>',
    line: '<rect x="4" y="8.5" width="16" height="4" rx="1.5"/><path d="M5.5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-6.5M12 8.5v12"/><path d="M12 8.5c-1-2.8-2.4-4.3-4-4.3a2.15 2.15 0 0 0 0 4.3M12 8.5c1-2.8 2.4-4.3 4-4.3a2.15 2.15 0 0 1 0 4.3"/>',
  },
  birthday: {
    acc: '<path d="M5.5 14.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6h-13Z"/><path class="solid" d="M12 4.2c.9.9 1.2 1.6 1.2 2.2a1.2 1.2 0 0 1-2.4 0c0-.6.3-1.3 1.2-2.2Z"/>',
    line: '<path d="M4.5 20.5h15M5.5 20.5v-6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6"/><path d="M5.5 16.2c1.1.9 2.15.9 3.25 0s2.15-.9 3.25 0 2.15.9 3.25 0 2.15-.9 3.25 0"/><path d="M12 12.5V9.3"/>',
  },
  review: {
    acc: '<path d="M5.5 4.5h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.3L8 20.5v-3H5.5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"/>',
    line: '<path d="M5.5 4.5h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.3L8 20.5v-3H5.5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"/><path d="m12 7.8 1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z"/>',
  },
  address: {
    acc: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/>',
    line: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  },
  feedback: {
    acc: '<path d="M12 3.8c4.7 0 8.5 3.3 8.5 7.4s-3.8 7.4-8.5 7.4c-1 0-2-.15-2.9-.43L5 20l.9-3.6c-1.5-1.3-2.4-3.2-2.4-5.2 0-4.1 3.8-7.4 8.5-7.4Z"/>',
    line: '<path d="M12 3.8c4.7 0 8.5 3.3 8.5 7.4s-3.8 7.4-8.5 7.4c-1 0-2-.15-2.9-.43L5 20l.9-3.6c-1.5-1.3-2.4-3.2-2.4-5.2 0-4.1 3.8-7.4 8.5-7.4Z"/><path d="M12 8v3.8"/><circle class="dot" cx="12" cy="14.6" r=".95"/>',
  },
  support: {
    acc: '<rect x="3.5" y="12.5" width="4" height="6" rx="1.8"/><rect x="16.5" y="12.5" width="4" height="6" rx="1.8"/>',
    line: '<path d="M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5"/><rect x="3.5" y="12.5" width="4" height="6" rx="1.8"/><rect x="16.5" y="12.5" width="4" height="6" rx="1.8"/><path d="M18.5 18.5c0 1.4-1.6 2.2-4 2.2H13"/>',
  },
  settings: {
    acc: `<path d="${GEAR}"/>`,
    line: `<path d="${GEAR}"/><circle cx="12" cy="12" r="3"/>`,
  },
}

const icon = computed(() => ICONS[props.name] || ICONS.orders)
</script>

<template>
  <svg class="me-line" :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true">
    <g class="acc" v-html="icon.acc" />
    <g class="line" v-html="icon.line" />
  </svg>
</template>

<style scoped>
.me-line { display: block; overflow: visible; }
.acc :deep(*) { fill: currentColor; fill-opacity: 0.16; stroke: none; }
.acc :deep(.solid) { fill-opacity: 0.9; }
.line :deep(*) { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.line :deep(.dot) { fill: currentColor; stroke: none; }
</style>
