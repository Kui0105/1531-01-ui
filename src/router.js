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
      page('评估资料表', 'assessmentForm', () => import('./pages/AssessmentFormPage.vue')),
      page('评估报告', 'assessmentReport', () => import('./pages/AssessmentReportPage.vue')),
      page('我的预约', 'myBookings', () => import('./pages/MyBookingsPage.vue')),
      page('预约详情', 'bookingDetail', () => import('./pages/BookingDetailPage.vue')),
      page('康复档案', 'rehabRecord', () => import('./pages/RehabRecordPage.vue')),
      page('商城', 'products', () => import('./pages/ProductsPage.vue')),
      page('商品详情', 'productDetail', () => import('./pages/ProductDetailPage.vue')),
      page('购物车', 'cart', () => import('./pages/CartPage.vue')),
      page('提交订单', 'orderConfirm', () => import('./pages/OrderConfirmPage.vue')),
      page('消息中心', 'messages', () => import('./pages/MessagesPage.vue')),
      page('个人中心', 'my', () => import('./pages/MyPage.vue')),
    ],
  },
]

export const allPages = pageGroups.flatMap((g) => g.pages)

const routes = [
  { path: '/', redirect: '/home' },
  ...allPages.map((p) => ({ path: p.path, name: p.key, component: p.component, meta: { title: p.label } })),
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
