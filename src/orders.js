import { reactive } from 'vue'

export const orderTypes = ['评估订单', '服务订单', '商品订单']

export const statusesByType = {
  评估订单: ['全部', '待付款', '待评估', '服务中', '已完成', '已取消'],
  服务订单: ['全部', '待付款', '待服务', '服务中', '已完成', '已取消'],
  商品订单: ['全部', '待付款', '待发货', '待收货', '已完成', '已取消'],
}

export const paidStatus = { 评估订单: '待评估', 服务订单: '待服务', 商品订单: '待发货' }

export function logisticsOf(o) {
  const d = o.date
  const base = [
    { time: `${d} 10:25`, title: '商品正在打包', content: '商家已完成订单拣货，正在为商品打包。' },
    { time: `${d} 09:40`, title: '商家已接单', content: '订单已支付成功，等待商家安排发货。' },
  ]
  if (o.status === '待发货') return { carrier: '商家配送', stage: '待揽收', trackingNo: '待商家发货后生成', tracks: base }
  const shipped = [
    { time: `${d} 18:20`, title: '运输中', content: '快件已到达【上海静安集散中心】，正在派往下一站。' },
    { time: `${d} 14:05`, title: '已揽收', content: '顺丰速运快递员已揽收，物流单号已生成。' },
    ...base,
  ]
  if (o.status === '待收货') return { carrier: '顺丰速运', stage: '运输中', trackingNo: 'SF1428 0963 2210', tracks: shipped }
  return {
    carrier: '顺丰速运',
    stage: '已签收',
    trackingNo: 'SF1428 0963 2210',
    tracks: [{ time: `${d} 次日 11:32`, title: '已签收', content: '快件已由本人签收，感谢使用顺丰速运。' }, ...shipped],
  }
}

export const totalUses = (o) => Math.max(1, o.quantity || 1)
export const remainingUses = (o) => Math.max(0, totalUses(o) - (o.redemptions || []).length)

export const orders = reactive([
  { no: 'EV2026110401', type: '评估订单', status: '待付款', name: '运动损伤精准评估', desc: '60 分钟 · 评估服务', price: 398, date: '2026-11-04', left: '14:19', sid: 2, img: '/assets/service-injury.png' },
  { no: 'EV2026110402', type: '评估订单', status: '待评估', name: '青少年运动脑科学评估', desc: '90 分钟 · 评估服务', price: 598, date: '2026-11-03', sid: 1, img: '/assets/service-brain.png', expiry: '2027-02-28' },
  { no: 'EV2026110403', type: '评估订单', status: '服务中', name: '青少年儿童营养评估', desc: '45 分钟 · 评估服务', price: 298, date: '2026-11-02', sid: 3, img: '/assets/service-nutrition.png', expiry: '2027-02-28' },
  { no: 'EV2026110404', type: '评估订单', status: '已完成', name: '运动损伤精准评估', desc: '60 分钟 · 评估服务', price: 398, date: '2026-10-29', sid: 2, img: '/assets/service-injury.png', expiry: '2027-01-29', redeemed: { time: '2026-10-30 15:20', store: '静安运动康复中心', coach: '陈教练' } },
  { no: 'EV2026110406', type: '评估订单', status: '已取消', name: '青少年儿童营养评估', desc: '45 分钟 · 评估服务', price: 298, date: '2026-10-25', sid: 3, img: '/assets/service-nutrition.png' },
  { no: 'SV2026110401', type: '服务订单', status: '待付款', name: '颈肩腰放松疗程', desc: '45 分钟 · 到店康复', price: 268, date: '2026-11-04', left: '14:19', sid: 5, img: '/assets/service-back.png' },
  { no: 'SV2026110402', type: '服务订单', status: '待服务', name: '筋膜放松体验卡', desc: '3 次卡 · 待服务', price: 699, date: '2026-11-03', sid: 5, img: '/assets/service-back.png', quantity: 3, redemptions: [], expiry: '2027-02-28' },
  { no: 'SV2026110403', type: '服务订单', status: '服务中', name: '膝关节运动康复', desc: '50 分钟 · 购买 3 份', price: 984, date: '2026-11-02', sid: 4, img: '/assets/service-knee.png', quantity: 3, expiry: '2027-02-28', redemptions: [
    { time: '2026-11-02 14:50', store: '静安运动康复中心', coach: '林教练' },
    { time: '2026-11-09 10:30', store: '徐汇运动康复中心', coach: '赵教练' },
  ] },
  { no: 'SV2026110404', type: '服务订单', status: '已完成', name: '膝关节运动康复', desc: '50 分钟 · 购买 2 份', price: 656, date: '2026-10-29', sid: 4, img: '/assets/service-knee.png', quantity: 2, expiry: '2027-01-29', redemptions: [
    { time: '2026-10-30 10:00', store: '静安运动康复中心', coach: '林教练' },
    { time: '2026-11-06 16:30', store: '静安运动康复中心', coach: '林教练' },
  ] },
  { no: 'SV2026110405', type: '服务订单', status: '售后中', name: '颈肩腰放松疗程', desc: '45 分钟 · 售后处理中', price: 268, date: '2026-10-27', sid: 5, img: '/assets/service-back.png' },
  { no: 'SV2026110406', type: '服务订单', status: '已取消', name: '膝关节运动康复', desc: '50 分钟 · 到店康复', price: 328, date: '2026-10-25', sid: 4, img: '/assets/service-knee.png' },
  { no: 'GD2026110401', type: '商品订单', status: '待付款', name: '运动恢复筋膜球', desc: '标准款 × 1', price: 59, date: '2026-11-04', left: '28:40', pid: 5, img: '/assets/product-ball.png' },
  { no: 'GD2026110402', type: '商品订单', status: '待发货', name: '弹力阻力带三件套', desc: '中阻力 × 1', price: 69, date: '2026-11-03', pid: 3, img: '/assets/product-band.png' },
  { no: 'GD2026110403', type: '商品订单', status: '待收货', name: '深层肌肉放松泡沫轴', desc: '标准款 33cm × 1', price: 129, date: '2026-11-02', pid: 1, img: '/assets/product-roller.png' },
  { no: 'GD2026110404', type: '商品订单', status: '已完成', name: '运动恢复筋膜球', desc: '加硬款 × 1', price: 59, date: '2026-10-29', pid: 5, img: '/assets/product-ball.png' },
  { no: 'GD2026110405', type: '商品订单', status: '售后中', name: '弹力阻力带三件套', desc: '中阻力 × 1 · 退货处理中', price: 69, date: '2026-10-27', pid: 3, img: '/assets/product-band.png' },
  { no: 'GD2026110406', type: '商品订单', status: '已取消', name: '深层肌肉放松泡沫轴', desc: '标准款 33cm × 1', price: 129, date: '2026-10-25', pid: 1, img: '/assets/product-roller.png' },
])
