import { services } from './data.js'
import { managerBookings } from './managerBookings.js'
import { appointments, customers, findCustomer, findOrder, iiAppointments } from './therapist.js'

const STORE = '静安运动康复中心'
const sources = { t: appointments, ii: iiAppointments, m: managerBookings }

export const dayText = (d) => `2026-12-${String(d).padStart(2, '0')}`

export function unitPrice(name) {
  const hit = services.find((s) => s.name === name) || services.find((s) => s.name.includes(name.slice(0, 4)) || name.includes(s.name.slice(0, 4)))
  return hit?.price ?? 298
}

function linkedOrder(customerId, svc) {
  return findCustomer(customerId)?.orders.find((o) => o.name === svc) || null
}

function buildRecords(base, used, svc, coach) {
  const list = base.map((r) => ({ ...r }))
  for (let i = list.length; i < used; i++) {
    list.push({ store: STORE, coach, service: `${svc} · 第 ${used - i} 次`, time: `2026-11-${String(28 - i * 7).padStart(2, '0')} 10:00` })
  }
  return list.slice(0, used)
}

export function resolveStaffOrder(query) {
  if (query.order) {
    const hit = findOrder(query.order)
    if (!hit) return null
    const { customer, order } = hit
    return {
      kind: 'order',
      raw: null,
      id: order.id,
      svc: order.name,
      img: order.img,
      isEval: order.name.includes('评估'),
      status: order.used < order.total ? '使用中' : '已完成',
      redeemed: order.used > 0,
      total: order.total,
      used: order.used,
      expiry: order.expiry,
      records: order.records,
      customer: customer.name,
      customerId: customer.id,
      phone: customer.phone,
      coach: order.records[0]?.coach || '—',
      store: STORE,
      when: '',
      dur: '',
      created: (order.records.at(-1)?.time || '2026-10-01 09:00').slice(0, 10) + ' 09:12',
    }
  }
  const src = sources[query.src] ? query.src : 't'
  const a = sources[src].find((x) => x.id === query.id)
  if (!a) return null
  const linked = linkedOrder(a.customerId, a.svc)
  const customer = findCustomer(a.customerId) || customers[0]
  const coach = a.coach || (src === 'ii' ? '孙康复师' : '林教练')
  const used = a.used ?? 0
  return {
    kind: 'appt',
    src,
    raw: a,
    id: a.id,
    svc: a.svc,
    img: a.img,
    isEval: a.isEval,
    status: a.status,
    redeemed: a.redeemed,
    total: a.total ?? 1,
    used,
    expiry: linked?.expiry || '2027-06-10',
    records: buildRecords(linked?.records || [], used, a.svc, coach),
    customer: a.name,
    customerId: a.customerId,
    phone: customer.phone,
    coach,
    store: STORE,
    when: `${dayText(a.d ?? 10)} ${a.time}`,
    dur: a.dur,
    created: `${dayText(Math.max((a.d ?? 10) - 3, 1))} 18:26`,
  }
}
