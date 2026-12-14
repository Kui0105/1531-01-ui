import { createRouter, createWebHistory } from 'vue-router'

const page = (label, key, loader) => ({ label, key, path: `/${key.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}`, component: loader })

export const pageGroups = [
  {
    title: '用户端',
    pages: [
      page('启动页', 'splash', () => import('./pages/SplashPage.vue')),
      page('身份选择', 'role', () => import('./pages/RolePage.vue')),
      page('授权登录', 'login', () => import('./pages/LoginPage.vue')),
      page('首页', 'home', () => import('./pages/HomePage.vue')),
      page('服务列表', 'serviceList', () => import('./pages/ServiceListPage.vue')),
      page('服务详情', 'serviceDetail', () => import('./pages/ServiceDetailPage.vue')),
      page('康复师详情', 'coach', () => import('./pages/CoachDetailPage.vue')),
      page('门店列表', 'storeList', () => import('./pages/StoreListPage.vue')),
      page('门店详情', 'storeDetail', () => import('./pages/StoreDetailPage.vue')),
      page('搜索', 'search', () => import('./pages/SearchPage.vue')),
      page('搜索结果', 'searchResult', () => import('./pages/SearchResultPage.vue')),
      page('平台公告', 'announcements', () => import('./pages/AnnouncementsPage.vue')),
      page('公告详情', 'announcementDetail', () => import('./pages/AnnouncementDetailPage.vue')),
      page('预约服务', 'booking', () => import('./pages/BookingPage.vue')),
      page('评估资料表', 'userAssessment', () => import('./pages/UserAssessmentPage.vue')),
      page('评估资料表（康复师）', 'assessmentForm', () => import('./pages/AssessmentFormPage.vue')),
      page('评估报告', 'assessmentReport', () => import('./pages/AssessmentReportPage.vue')),
      page('我的预约', 'myBookings', () => import('./pages/MyBookingsPage.vue')),
      page('预约详情', 'bookingDetail', () => import('./pages/BookingDetailPage.vue')),
      page('康复档案', 'rehabRecord', () => import('./pages/RehabRecordPage.vue')),
      page('商城', 'products', () => import('./pages/ProductsPage.vue')),
      page('商品详情', 'productDetail', () => import('./pages/ProductDetailPage.vue')),
      page('购物车', 'cart', () => import('./pages/CartPage.vue')),
      page('提交订单', 'orderConfirm', () => import('./pages/OrderConfirmPage.vue')),
      page('服务订单提交', 'serviceCheckout', () => import('./pages/ServiceCheckoutPage.vue')),
      page('我的订单', 'orders', () => import('./pages/OrdersPage.vue')),
      page('订单详情', 'orderDetail', () => import('./pages/OrderDetailPage.vue')),
      page('物流详情', 'logisticsDetail', () => import('./pages/LogisticsDetailPage.vue')),
      page('售后/退款', 'afterSaleOrders', () => import('./pages/AfterSaleOrdersPage.vue')),
      page('售后详情', 'afterSaleDetail', () => import('./pages/AfterSaleDetailPage.vue')),
      page('申请售后', 'afterSale', () => import('./pages/AfterSalePage.vue')),
      page('填写退货物流', 'returnLogistics', () => import('./pages/ReturnLogisticsPage.vue')),
      page('消息中心', 'messages', () => import('./pages/MessagesPage.vue')),
      page('个人中心', 'my', () => import('./pages/MyPage.vue')),
      page('完善资料', 'profile', () => import('./pages/ProfilePage.vue')),
      page('会员等级', 'growth', () => import('./pages/GrowthPage.vue')),
      page('我的积分', 'points', () => import('./pages/PointsPage.vue')),
      page('剩余卡次', 'remainCards', () => import('./pages/RemainCardsPage.vue')),
      page('优惠券', 'coupons', () => import('./pages/CouponsPage.vue')),
      page('成长值明细', 'growthDetail', () => import('./pages/GrowthDetailPage.vue')),
      page('邀请有礼', 'rewards', () => import('./pages/RewardsPage.vue')),
      page('推广名片', 'promotionPoster', () => import('./pages/PromotionPosterPage.vue')),
      page('推广团队', 'promotionTeam', () => import('./pages/PromotionTeamPage.vue')),
      page('推广订单', 'promotionOrders', () => import('./pages/PromotionOrdersPage.vue')),
      page('佣金明细', 'commissionDetails', () => import('./pages/CommissionDetailsPage.vue')),
      page('佣金提现', 'promotionWithdraw', () => import('./pages/PromotionWithdrawPage.vue')),
      page('提现记录', 'withdrawalRecords', () => import('./pages/WithdrawalRecordsPage.vue')),
      page('生日特权', 'birthday', () => import('./pages/BirthdayPage.vue')),
      page('收货地址', 'addresses', () => import('./pages/AddressesPage.vue')),
      page('我的评价', 'reviews', () => import('./pages/ReviewsPage.vue')),
      page('评价表单', 'reviewForm', () => import('./pages/ReviewFormPage.vue')),
      page('评价详情', 'reviewDetail', () => import('./pages/ReviewDetailPage.vue')),
      page('投诉反馈', 'complaints', () => import('./pages/ComplaintsPage.vue')),
      page('新增投诉', 'complaintForm', () => import('./pages/ComplaintFormPage.vue')),
      page('联系客服', 'support', () => import('./pages/SupportPage.vue')),
      page('设置', 'settings', () => import('./pages/SettingsPage.vue')),
      page('用户资料', 'accountSettingsProfile', () => import('./pages/AccountProfilePage.vue')),
      page('用户协议', 'userAgreement', () => import('./pages/UserAgreementPage.vue')),
      page('隐私政策', 'privacyPolicy', () => import('./pages/PrivacyPolicyPage.vue')),
    ],
  },
  {
    title: '员工端 · 康复师',
    pages: [
      page('员工授权登录', 'employeeLogin', () => import('./pages/EmployeeLoginPage.vue')),
      page('工作台', 'employee', () => import('./pages/EmployeePage.vue')),
      page('排班', 'therapistSchedule', () => import('./pages/TherapistSchedulePage.vue')),
      page('客户', 'therapistCustomers', () => import('./pages/TherapistCustomersPage.vue')),
      page('消息', 'therapistMessages', () => import('./pages/TherapistMessagesPage.vue')),
      page('绩效', 'therapistPerformance', () => import('./pages/TherapistPerformancePage.vue')),
      page('门店协作互评', 'therapistPeerTask', () => import('./pages/TherapistPeerTaskPage.vue')),
      page('同事评价', 'therapistPeerReview', () => import('./pages/TherapistPeerReviewPage.vue')),
      page('客户服务订单', 'therapistCustomerOrders', () => import('./pages/TherapistCustomerOrdersPage.vue')),
      page('服务记录', 'therapistServiceHistory', () => import('./pages/TherapistServiceHistoryPage.vue')),
      page('订单详情', 'staffOrderDetail', () => import('./pages/StaffOrderDetailPage.vue')),
      page('康复纪要/小结', 'rehabForm', () => import('./pages/RehabFormPage.vue')),
    ],
  },
  {
    title: '员工端 · 店长',
    pages: [
      page('工作台', 'managerWorkbench', () => import('./pages/ManagerWorkbenchPage.vue')),
      page('排班', 'managerSchedule', () => import('./pages/ManagerSchedulePage.vue')),
      page('出勤列表', 'managerAttendance', () => import('./pages/ManagerAttendancePage.vue')),
      page('代客预约', 'managerBooking', () => import('./pages/ManagerBookingPage.vue')),
      page('客户', 'managerCustomers', () => import('./pages/ManagerCustomersPage.vue')),
      page('客户复测待处理', 'managerRetest', () => import('./pages/ManagerRetestPage.vue')),
      page('消息', 'managerMessages', () => import('./pages/ManagerMessagesPage.vue')),
      page('优惠券发放', 'managerCoupons', () => import('./pages/ManagerCouponsPage.vue')),
      page('投诉反馈', 'managerComplaints', () => import('./pages/ManagerComplaintsPage.vue')),
      page('绩效', 'managerPerformance', () => import('./pages/ManagerPerformancePage.vue')),
      page('人员绩效详情', 'managerStaffPerformance', () => import('./pages/ManagerStaffPerformancePage.vue')),
    ],
  },
]

export const allPages = pageGroups.flatMap((g) => g.pages)

const routes = [
  { path: '/', redirect: '/splash' },
  ...allPages.map((p) => ({ path: p.path, name: p.key, component: p.component, meta: { title: p.label } })),
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// A dev hot-reload or redeploy can invalidate a lazily imported page; reload once to fetch the fresh module.
const RELOAD_KEY = 'lflx_chunk_reload'
router.onError((error, to) => {
  const isChunkError = /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(error?.message || '')
  if (!isChunkError) return
  const target = to?.fullPath || location.pathname
  if (sessionStorage.getItem(RELOAD_KEY) === target) return
  sessionStorage.setItem(RELOAD_KEY, target)
  location.assign(target)
})
router.afterEach(() => sessionStorage.removeItem(RELOAD_KEY))

export default router
