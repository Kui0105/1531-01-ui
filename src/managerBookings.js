import { reactive } from 'vue'
import { isSummaryVisit } from './therapist.js'

export const managerBookings = reactive([
  { d: 10, id: 'SO2026110212', name: '赵女士', svc: '颈肩腰放松疗程', dur: '50 分钟', used: 3, total: 10, time: '09:00', coach: '周店长', status: '待核销', img: '/assets/service-back.png' },
  { d: 10, id: 'SO2026110211', name: '孙先生', svc: '运动损伤评估', dur: '60 分钟', used: 0, total: 1, time: '11:00', coach: '周店长', status: '待服务', img: '/assets/service-injury.png' },
  { d: 10, id: 'SO2026102502', name: '张女士', svc: '膝关节运动康复', dur: '50 分钟', used: 4, total: 10, time: '15:00', coach: '周店长', status: '服务中', img: '/assets/service-knee.png' },
  { d: 10, id: 'SO2026110213', name: '钱先生', svc: '体态纠正', dur: '50 分钟', used: 1, total: 10, time: '13:00', coach: '周店长', status: '服务中', img: '/assets/service-back.png' },
  { d: 10, id: 'SO2026110214', name: '吴女士', svc: '运动损伤评估', dur: '60 分钟', used: 0, total: 1, time: '14:00', coach: '周店长', status: '服务中', img: '/assets/service-injury.png' },
  { d: 10, id: 'SO2025091803', name: '王女士', svc: '颈肩腰放松疗程', dur: '50 分钟', used: 5, total: 10, time: '17:30', coach: '周店长', status: '待服务', img: '/assets/service-back.png' },
  { d: 10, id: 'SO2026102501', name: '张女士', svc: '膝关节运动康复', dur: '50 分钟', used: 2, total: 10, time: '10:00', coach: '林教练', status: '待服务', img: '/assets/service-knee.png' },
  { d: 10, id: 'SO2026110202', name: '李先生', svc: '运动损伤评估', dur: '60 分钟', used: 2, total: 10, time: '14:00', coach: '林教练', status: '待服务', img: '/assets/service-injury.png' },
  { d: 10, id: 'SO2026110203', name: '李先生', svc: '运动损伤评估', dur: '60 分钟', used: 2, total: 10, time: '15:30', coach: '赵教练', status: '待服务', img: '/assets/service-injury.png' },
  { d: 10, id: 'SO2026110205', name: '王女士', svc: '颈肩腰放松疗程', dur: '50 分钟', used: 2, total: 10, time: '16:00', coach: '陈教练', status: '服务中', img: '/assets/service-back.png' },
  { d: 10, id: 'SO2026110207', name: '张女士', svc: '膝关节运动康复', dur: '50 分钟', used: 2, total: 10, time: '17:30', coach: '林教练', status: '待核销', img: '/assets/service-knee.png' },
  { d: 11, id: 'SO2026110208', name: '赵同学', svc: '青少年运动脑科学评估', dur: '90 分钟', used: 2, total: 10, time: '10:00', coach: '赵教练', status: '待服务', img: '/assets/service-brain.png' },
  { d: 15, id: 'SO2026110209', name: '刘女士', svc: '青少年儿童营养评估', dur: '45 分钟', used: 2, total: 10, time: '11:00', coach: '陈教练', status: '待服务', img: '/assets/service-nutrition.png' },
].map((b) => {
  const base = { redeemed: false, isEval: b.svc.includes('评估'), ...b }
  return { needSummary: isSummaryVisit(base), ...base }
}))

export const sortByTime = (list) => [...list].sort((a, b) => a.time.localeCompare(b.time))

export const TODAY = 10
export const NOW = '10:30'

export const slotTimes = Array.from({ length: 24 }, (_, i) => `${String(9 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`)

const restTimes = ['12:00', '12:30']

export function bookingSlots(d, coach) {
  return slotTimes.map((time) => {
    let reason = ''
    if (d === TODAY && time <= NOW) reason = '已过'
    else if (restTimes.includes(time)) reason = '休息'
    else if (managerBookings.some((b) => b.d === d && b.time === time && b.coach === coach && b.status !== '已完成')) reason = '已约'
    return { time, available: !reason, reason }
  })
}

export const durationOf = (svc) => (svc.includes('脑科学') ? '90 分钟' : svc.includes('评估') ? '60 分钟' : '50 分钟')
