import { ref } from 'vue'
import { paidStatus } from './orders.js'

const A = (key, label, style = 'line') => ({ key, label, style })

export function orderActions(o, detail = false) {
  if (o.status === '售后中') return [A('afterSaleDetail', '售后详情')]
  if (o.status === '已取消') return [A('rebuy', '再次购买')]
  if (o.status === '待付款') return [A('cancel', '取消订单'), A('pay', '立即支付', 'primary')]

  if (o.type === '评估订单') {
    if (o.status === '待评估') {
      const list = [A('bookAssess', '预约评估'), A('assessNow', '立即评估', 'ghost'), A('serviceNow', '立即服务', 'primary')]
      return detail ? [...list, A('cancel', '取消订单')] : list
    }
    if (o.status === '已完成') return [A('review', '评价服务', 'ghost')]
    return []
  }

  if (o.type === '服务订单') {
    if (o.status === '待服务') return [A('cancel', '取消订单'), A('bookService', '预约服务', 'ghost'), A('serviceNow', '立即服务', 'primary')]
    if (o.status === '服务中') return [A('afterSale', '申请售后'), A('bookService', '预约服务', 'ghost'), A('serviceNow', '立即服务', 'primary')]
    if (o.status === '已完成') return [A('review', '评价服务', 'ghost')]
    return []
  }

  if (o.status === '待发货') return [A('cancel', '取消订单')]
  if (o.status === '待收货') return [A('logistics', '查看物流'), A('confirmReceived', '确认收货', 'primary')]
  if (o.status === '已完成') return [A('afterSale', '申请售后'), A('rebuy', '再次购买'), A('comment', '去评价', 'primary')]
  return []
}

const kind = (o) => (o.type === '评估订单' ? 'assess' : 'service')

export function useOrderActions(nav) {
  const pendingCancel = ref(null)
  const pendingReceive = ref(null)

  function confirmReceive() {
    const o = pendingReceive.value
    if (!o) return
    o.status = '已完成'
    pendingReceive.value = null
    nav.toast('已确认收货')
  }

  const handlers = {
    cancel: (o) => (pendingCancel.value = o),
    pay: (o) => {
      o.status = paidStatus[o.type]
      o.left = ''
      nav.toast('支付成功')
    },
    bookAssess: (o) => nav.go('booking', { id: o.sid, no: o.no, kind: 'assess' }),
    assessNow: (o) => nav.go('booking', { id: o.sid, no: o.no, kind: 'assess', mode: 'now' }),
    bookService: (o) => nav.go('booking', { id: o.sid, no: o.no, kind: 'service' }),
    serviceNow: (o) => nav.go('booking', { id: o.type === '评估订单' ? 4 : o.sid, no: o.no, kind: 'service', mode: 'now' }),
    afterSale: (o) => nav.go('afterSale', { no: o.no }),
    afterSaleDetail: (o) => nav.go('afterSaleDetail', { no: o.no }),
    review: (o) => nav.go('reviewForm', { name: o.name, spec: o.desc }),
    comment: (o) => nav.go('reviewForm', { name: o.name, spec: o.desc }),
    logistics: (o) => nav.go('logisticsDetail', { no: o.no }),
    confirmReceived: (o) => (pendingReceive.value = o),
    rebuy: (o) => (o.type === '商品订单' ? nav.go('productDetail', { id: o.pid }) : nav.go('serviceDetail', { id: o.sid })),
  }

  const run = (o, key) => handlers[key]?.(o)

  function confirmCancel() {
    const o = pendingCancel.value
    if (!o) return
    const paid = o.status !== '待付款'
    o.status = '已取消'
    o.left = ''
    pendingCancel.value = null
    nav.toast(paid ? '订单已取消，款项将原路退回' : '订单已取消')
  }

  const cancelMessage = (o) =>
    !o ? '' : o.status === '待付款' ? '取消后订单将关闭，优惠券与积分将退回账户。' : `取消后订单将关闭，实付 ¥${o.price} 将原路退回。`

  return { pendingCancel, pendingReceive, run, confirmCancel, confirmReceive, cancelMessage, kind }
}
