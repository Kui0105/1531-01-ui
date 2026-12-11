import { reactive } from 'vue'

export const managerRetests = reactive([
  { id: 'RT1', name: '王女士', svc: '颈肩腰放松疗程', time: '2026-12-12 10:30', done: false },
  { id: 'RT2', name: '张女士', svc: '膝关节运动康复', time: '2026-12-14 14:00', done: false },
])

export const pendingRetests = () => managerRetests.filter((r) => !r.done).length
