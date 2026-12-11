import { reactive } from 'vue'

export const orderTypes = ['评估订单', '服务订单', '商品订单']

export const statusesByType = {
  评估订单: ['全部', '待付款', '待评估', '服务中', '已完成', '已取消'],
  服务订单: ['全部', '待付款', '待服务', '服务中', '已完成', '已取消'],
  商品订单: ['全部', '待付款', '待发货', '待收货', '已完成', '已取消'],
}

export const paidStatus = { 评估订单: '待评估', 服务订单: '待服务', 商品订单: '待发货' }

export const orders = reactive([
  { no: 'EV2026110401', type: '评估订单', status: '待付款', name: '运动损伤精准评估', desc: '60 分钟 · 评估服务', price: 398, date: '2026-11-04', left: '14:19', sid: 2, img: '/assets/service-injury.png' },
  { no: 'EV2026110402', type: '评估订单', status: '待评估', name: '青少年运动脑科学评估', desc: '90 分钟 · 评估服务', price: 598, date: '2026-11-03', sid: 1, img: '/assets/service-brain.png' },
  { no: 'EV2026110403', type: '评估订单', status: '服务中', name: '青少年儿童营养评估', desc: '45 分钟 · 评估服务', price: 298, date: '2026-11-02', sid: 3, img: '/assets/service-nutrition.png' },
  { no: 'EV2026110404', type: '评估订单', status: '已完成', name: '运动损伤精准评估', desc: '60 分钟 · 评估服务', price: 398, date: '2026-10-29', sid: 2, img: '/assets/service-injury.png' },
  { no: 'EV2026110406', type: '评估订单', status: '已取消', name: '青少年儿童营养评估', desc: '45 分钟 · 评估服务', price: 298, date: '2026-10-25', sid: 3, img: '/assets/service-nutrition.png' },
  { no: 'SV2026110401', type: '服务订单', status: '待付款', name: '颈肩腰放松疗程', desc: '45 分钟 · 到店康复', price: 268, date: '2026-11-04', left: '14:19', sid: 5, img: '/assets/service-back.png' },
  { no: 'SV2026110402', type: '服务订单', status: '待服务', name: '筋膜放松体验卡', desc: '3 次卡 · 待服务', price: 699, date: '2026-11-03', sid: 5, img: '/assets/service-back.png' },
  { no: 'SV2026110403', type: '服务订单', status: '服务中', name: '膝关节运动康复', desc: '50 分钟 · 林教练', price: 328, date: '2026-11-02', sid: 4, img: '/assets/service-knee.png' },
  { no: 'SV2026110404', type: '服务订单', status: '已完成', name: '膝关节运动康复', desc: '50 分钟 · 林教练', price: 328, date: '2026-10-29', sid: 4, img: '/assets/service-knee.png' },
  { no: 'SV2026110405', type: '服务订单', status: '售后中', name: '颈肩腰放松疗程', desc: '45 分钟 · 售后处理中', price: 268, date: '2026-10-27', sid: 5, img: '/assets/service-back.png' },
  { no: 'SV2026110406', type: '服务订单', status: '已取消', name: '膝关节运动康复', desc: '50 分钟 · 到店康复', price: 328, date: '2026-10-25', sid: 4, img: '/assets/service-knee.png' },
  { no: 'GD2026110401', type: '商品订单', status: '待付款', name: '运动恢复筋膜球', desc: '标准款 × 1', price: 59, date: '2026-11-04', left: '28:40', pid: 5, img: '/assets/product-ball.png' },
  { no: 'GD2026110402', type: '商品订单', status: '待发货', name: '弹力阻力带三件套', desc: '中阻力 × 1', price: 69, date: '2026-11-03', pid: 3, img: '/assets/product-band.png' },
  { no: 'GD2026110403', type: '商品订单', status: '待收货', name: '深层肌肉放松泡沫轴', desc: '标准款 33cm × 1', price: 129, date: '2026-11-02', pid: 1, img: '/assets/product-roller.png' },
  { no: 'GD2026110404', type: '商品订单', status: '已完成', name: '运动恢复筋膜球', desc: '加硬款 × 1', price: 59, date: '2026-10-29', pid: 5, img: '/assets/product-ball.png' },
  { no: 'GD2026110405', type: '商品订单', status: '售后中', name: '弹力阻力带三件套', desc: '中阻力 × 1 · 退货处理中', price: 69, date: '2026-10-27', pid: 3, img: '/assets/product-band.png' },
  { no: 'GD2026110406', type: '商品订单', status: '已取消', name: '深层肌肉放松泡沫轴', desc: '标准款 33cm × 1', price: 129, date: '2026-10-25', pid: 1, img: '/assets/product-roller.png' },
])
