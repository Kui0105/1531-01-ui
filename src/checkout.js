import { reactive, ref } from 'vue'

export const addressBook = ref([
  { id: 1, name: '张女士', phone: '138****2888', prov: '上海市', city: '上海市', dist: '静安区', addr: '南京西路 1288 号 8F', def: true },
  { id: 2, name: '张女士', phone: '138****2888', prov: '北京市', city: '北京市', dist: '朝阳区', addr: '建国路 88 号 10F', def: false },
])

export const coupons = [
  { id: 1, name: '满599减80', min: 599, off: 80, exp: '2026-12-31' },
  { id: 2, name: '满299减40', min: 299, off: 40, exp: '2026-12-31' },
  { id: 3, name: '满199减20', min: 199, off: 20, exp: '2027-01-15' },
  { id: 4, name: '无门槛 5 元券', min: 0, off: 5, exp: '2026-12-20' },
  { id: 5, name: '满999减150', min: 999, off: 150, exp: '2027-01-31' },
]

export const POINTS_BALANCE = 1280
export const POINTS_PER_YUAN = 100

export const checkout = reactive({
  addressId: null,
  storeId: 1,
  delivery: 'express',
  splitService: false,
  pickupName: '',
  pickupPhone: '',
  remark: '',
  couponId: undefined,
  usePoints: false,
})
