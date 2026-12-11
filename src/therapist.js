import { reactive } from 'vue'

export const peers = reactive([
  { id: 'PE001', name: '赵教练', title: '高级康复师', avatar: '/assets/coach-zhao.png', status: '待评价', score: 0, comment: '' },
  { id: 'PE002', name: '陈教练', title: '运动康复师', avatar: '/assets/coach-chen.png', status: '待评价', score: 0, comment: '' },
  { id: 'PE003', name: '前台小周', title: '门店前台', avatar: '/assets/coach-lin.png', status: '已评价', score: 8.5, comment: '沟通及时，服务交接清晰。' },
])

export const PEER_MAX = 10

const store = '静安运动康复中心'

export const customers = [
  {
    id: 'C001', name: '张女士', type: '复购', info: '小张 · 女 · 138****5678', phone: '138****5678',
    orders: [
      { id: 'SO202610280012', name: '膝关节运动康复', img: '/assets/service-knee.png', total: 10, used: 3, expiry: '2027-04-28',
        records: [
          { store, coach: '林教练', service: '膝关节运动康复 · 第 3 次', time: '2026-11-25 10:00' },
          { store, coach: '林教练', service: '膝关节运动康复 · 第 2 次', time: '2026-10-28 10:00' },
          { store, coach: '赵教练', service: '膝关节运动康复 · 第 1 次', time: '2026-10-21 14:00' },
        ] },
      { id: 'SO202610200031', name: '运动损伤评估', img: '/assets/service-injury.png', total: 1, used: 1, expiry: '2027-01-20',
        records: [{ store, coach: '林教练', service: '运动损伤评估', time: '2026-10-20 16:10' }] },
      { id: 'SO202609150008', name: '颈肩腰放松疗程', img: '/assets/service-back.png', total: 5, used: 5, expiry: '2026-12-15',
        records: [{ store, coach: '陈教练', service: '颈肩腰放松疗程 · 第 5 次', time: '2026-11-10 19:00' }] },
      { id: 'SO202611020017', name: '运动营养评估', img: '/assets/service-nutrition.png', total: 1, used: 0, expiry: '2027-05-02', records: [] },
    ],
  },
  {
    id: 'C002', name: '李先生', type: '新客', info: 'Leo · 男 · 139****6789', phone: '139****6789',
    orders: [
      { id: 'SO202612010005', name: '运动损伤评估', img: '/assets/service-injury.png', total: 2, used: 0, expiry: '2027-06-01', records: [] },
      { id: 'SO202612010006', name: '膝关节运动康复', img: '/assets/service-knee.png', total: 8, used: 1, expiry: '2027-06-01',
        records: [{ store, coach: '林教练', service: '膝关节运动康复 · 第 1 次', time: '2026-12-03 15:30' }] },
      { id: 'SO202612010007', name: '颈肩腰放松疗程', img: '/assets/service-back.png', total: 5, used: 0, expiry: '2027-06-01', records: [] },
      { id: 'SO202612010008', name: '运动营养评估', img: '/assets/service-nutrition.png', total: 1, used: 0, expiry: '2027-06-01', records: [] },
      { id: 'SO202612010009', name: '青少年运动脑科学评估', img: '/assets/service-brain.png', total: 1, used: 0, expiry: '2027-06-01', records: [] },
    ],
  },
  {
    id: 'C003', name: '王女士', type: '沉睡', info: '王女士 · 女 · 136****7890', phone: '136****7890',
    orders: [
      { id: 'SO202605120021', name: '颈肩腰放松疗程', img: '/assets/service-back.png', total: 10, used: 6, expiry: '2026-12-31',
        records: [{ store, coach: '林教练', service: '颈肩腰放松疗程 · 第 6 次', time: '2026-08-02 18:00' }] },
      { id: 'SO202605120022', name: '运动损伤评估', img: '/assets/service-injury.png', total: 1, used: 1, expiry: '2026-11-12',
        records: [{ store, coach: '赵教练', service: '运动损伤评估', time: '2026-05-12 11:00' }] },
    ],
  },
  {
    id: 'C004', name: '陈先生', type: '复购', info: '阿陈 · 男 · 137****8901', phone: '137****8901',
    orders: [
      { id: 'SO202611180040', name: '膝关节运动康复', img: '/assets/service-knee.png', total: 6, used: 2, expiry: '2027-05-18',
        records: [
          { store, coach: '林教练', service: '膝关节运动康复 · 第 2 次', time: '2026-12-06 09:30' },
          { store, coach: '林教练', service: '膝关节运动康复 · 第 1 次', time: '2026-11-29 09:30' },
        ] },
    ],
  },
]

export const SUMMARY_EVERY = 5
export const isSummaryVisit = (a) => !a.isEval && (a.used + 1) % SUMMARY_EVERY === 0

const appt = (a) => {
  const base = { status: '待服务', redeemed: false, isEval: a.svc.includes('评估'), ...a }
  return { needSummary: isSummaryVisit(base), ...base }
}

export const appointments = reactive([
  appt({ id: 'SO2026110210', d: 10, time: '09:00', name: '孙先生', customerId: 'C002', svc: '颈肩腰放松疗程', dur: '50 分钟', img: '/assets/service-back.png', total: 10, used: 5, status: '待核销' }),
  appt({ id: 'SO2026102501', d: 10, time: '10:00', name: '张女士', customerId: 'C001', svc: '膝关节运动康复', dur: '50 分钟', img: '/assets/service-knee.png', total: 10, used: 3 }),
  appt({ id: 'SO2026110206', d: 10, time: '11:00', name: '王女士', customerId: 'C003', svc: '颈肩腰放松疗程', dur: '50 分钟', img: '/assets/service-back.png', total: 10, used: 1, status: '服务中' }),
  appt({ id: 'SO2026110209', d: 10, time: '13:00', name: '刘女士', customerId: 'C003', svc: '膝关节运动康复', dur: '50 分钟', img: '/assets/service-knee.png', total: 10, used: 4, status: '服务中' }),
  appt({ id: 'SO2026110202', d: 10, time: '14:00', name: '李先生', customerId: 'C002', svc: '运动损伤评估', dur: '60 分钟', img: '/assets/service-injury.png', total: 1, used: 0, status: '服务中' }),
  appt({ id: 'SO2026110208', d: 10, time: '16:30', name: '陈先生', customerId: 'C004', svc: '体态纠正', dur: '50 分钟', img: '/assets/service-back.png', total: 10, used: 2, status: '服务中' }),
  appt({ id: 'SO2026110203', d: 10, time: '15:30', name: '李先生', customerId: 'C002', svc: '运动损伤评估', dur: '60 分钟', img: '/assets/service-injury.png', total: 1, used: 0 }),
  appt({ id: 'SO2026110301', d: 11, time: '09:30', name: '赵同学', customerId: 'C001', svc: '青少年运动脑科学评估', dur: '90 分钟', img: '/assets/service-brain.png', total: 1, used: 0 }),
  appt({ id: 'SO2026111501', d: 15, time: '16:00', name: '王女士', customerId: 'C003', svc: '颈肩腰放松疗程', dur: '50 分钟', img: '/assets/service-back.png', total: 10, used: 6 }),
])

export const iiStores = ['静安运动康复中心', '徐汇运动康复中心', '浦东运动康复中心']

export const iiAppointments = reactive([
  appt({ id: 'SO2026110300', d: 10, time: '09:00', name: '陈先生', customerId: 'C004', svc: '体重管理', dur: '45 分钟', img: '/assets/service-back.png', total: 4, used: 2, status: '已完成', redeemed: true }),
  appt({ id: 'SO2026110301', d: 10, time: '09:30', name: '赵同学', customerId: 'C001', svc: '青少年儿童营养评估', dur: '45 分钟', img: '/assets/service-nutrition.png', total: 1, used: 0, status: '服务中', isNutrition: true }),
  appt({ id: 'SO2026110302', d: 10, time: '11:00', name: '刘女士', customerId: 'C003', svc: '体态纠正', dur: '50 分钟', img: '/assets/service-back.png', total: 10, used: 9, status: '服务中', needSummary: true }),
  appt({ id: 'SO2026110306', d: 10, time: '13:00', name: '周女士', customerId: 'C003', svc: '肌骨关节养护', dur: '50 分钟', img: '/assets/service-knee.png', total: 6, used: 1, status: '服务中' }),
  appt({ id: 'SO2026110307', d: 10, time: '13:30', name: '陈先生', customerId: 'C004', svc: '体重管理', dur: '45 分钟', img: '/assets/service-back.png', total: 4, used: 3, status: '待核销' }),
  appt({ id: 'SO2026110303', d: 10, time: '14:00', name: '李先生', customerId: 'C002', svc: '成人运动脑科学评估', dur: '60 分钟', img: '/assets/service-brain.png', total: 1, used: 0, status: '服务中' }),
  appt({ id: 'SO2026110304', d: 10, time: '16:00', name: '王女士', customerId: 'C003', svc: '睡眠压力管理', dur: '50 分钟', img: '/assets/service-back.png', total: 6, used: 2 }),
  appt({ id: 'SO2026110305', d: 10, time: '17:30', name: '张女士', customerId: 'C001', svc: '运动表现提升', dur: '60 分钟', img: '/assets/service-knee.png', total: 8, used: 3 }),
  appt({ id: 'SO2026110401', d: 11, time: '10:00', name: '张女士', customerId: 'C001', svc: '肌骨关节养护', dur: '50 分钟', img: '/assets/service-knee.png', total: 6, used: 1 }),
  appt({ id: 'SO2026110402', d: 12, time: '15:00', name: '李先生', customerId: 'C002', svc: '专注力提升', dur: '45 分钟', img: '/assets/service-brain.png', total: 5, used: 0 }),
])

const shiftDefault = (d) => (d >= 7 && d <= 20 ? iiStores[Math.floor((d - 7) / 2) % iiStores.length] : '未安排')
export const iiShifts = reactive({})
export const iiShiftOf = (d) => iiShifts[d] ?? shiftDefault(d)

export const findCustomer = (id) => customers.find((c) => c.id === id)
export function findOrder(orderId) {
  for (const c of customers) {
    const o = c.orders.find((x) => x.id === orderId)
    if (o) return { customer: c, order: o }
  }
  return null
}
