import { reactive } from 'vue'

export const session = reactive({
  loggedIn: false,
  profileDone: false,
  newCouponPending: false,
  newCouponClaimed: false,
})
