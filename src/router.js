import { createRouter, createWebHashHistory } from 'vue-router'

export const pageGroups = [
  {
    title: '用户端',
    pages: [
      { label: '启动页' },
      { label: '身份选择' },
      { label: '授权登录' },
      { label: '首页', key: 'home', path: '/home', component: () => import('./pages/HomePage.vue') },
      { label: '服务列表', key: 'serviceList' },
      { label: '服务详情' },
      { label: '康复师详情' },
      { label: '门店列表', key: 'storeList' },
      { label: '门店详情' },
      { label: '搜索', key: 'search' },
      { label: '搜索结果' },
      { label: '平台公告', key: 'announcements' },
      { label: '公告详情' },
      { label: '预约服务' },
      { label: '评估资料表' },
      { label: '评估报告' },
      { label: '我的预约' },
      { label: '预约详情' },
      { label: '康复档案' },
      { label: '商城', key: 'products' },
      { label: '商品详情' },
      { label: '购物车' },
      { label: '消息中心', key: 'messages' },
      { label: '个人中心', key: 'my' },
    ],
  },
]

const routes = [
  { path: '/', redirect: '/home' },
  ...pageGroups.flatMap((g) => g.pages.filter((p) => p.component).map((p) => ({ path: p.path, name: p.key, component: p.component, meta: { title: p.label } }))),
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
