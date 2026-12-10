import { reactive } from 'vue'

export const employeePhones = [
  { phone: '13100000001', role: '康复师', kind: '康复师', name: '林教练', rank: '高级康复师Ⅲ', store: '静安运动康复中心', avatar: '/assets/coach-lin.png', home: 'employee' },
  { phone: '13100000002', role: '店长', kind: '普通店长', name: '王店长', rank: '店长Ⅴ级', store: '静安运动康复中心', avatar: '/assets/coach-zhao.png', home: 'managerWorkbench' },
  { phone: '13100000003', role: '店长', kind: '技术型店长', name: '周店长', rank: '店长Ⅴ级', store: '静安运动康复中心', avatar: '/assets/coach-chen.png', home: 'managerWorkbench' },
  { phone: '13100000004', role: '康复师', kind: '康复师Ⅱ', name: '孙康复师', rank: '康复师Ⅱ', store: '静安运动康复中心', shift: '今日班次 · 静安中心 09:00-15:00', avatar: '/assets/coach-lin.png', home: 'employee' },
]

const STORAGE_KEY = 'lflx_employee_phone'
const saved = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(STORAGE_KEY) : null

export const employee = reactive({
  phone: saved || '',
  get current() {
    return employeePhones.find((p) => p.phone === this.phone) || null
  },
})

export function loginEmployee(phone) {
  employee.phone = phone
  sessionStorage.setItem(STORAGE_KEY, phone)
}

export function logoutEmployee() {
  employee.phone = ''
  sessionStorage.removeItem(STORAGE_KEY)
}

export function currentTherapist() {
  const c = employee.current
  return c && c.role === '康复师' ? c : employeePhones[0]
}

export function currentManager() {
  const c = employee.current
  return c && c.role === '店长' ? c : employeePhones[1]
}

export const maskPhone = (p) => p.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
