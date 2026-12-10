export const categories = ['全部', '运动放松', '运动康复', '运动脑科学', '运动营养']

export const services = [
  { id: 1, name: '青少年运动脑科学评估', cat: '运动脑科学', time: '90分钟', tag: '评估', price: 598, old: 698, sold: 1260, img: '/assets/service-brain.png', desc: '专注力 · 协调性 · 反应力 多维测评' },
  { id: 2, name: '运动损伤精准评估', cat: '运动康复', time: '60分钟', tag: '评估', price: 398, old: 458, sold: 2318, img: '/assets/service-injury.png', desc: '动作筛查 + 体态分析，找准伤因' },
  { id: 3, name: '青少年儿童营养评估', cat: '运动营养', time: '45分钟', tag: '评估', price: 298, old: 368, sold: 986, img: '/assets/service-nutrition.png', desc: '体成分检测 + 膳食方案定制' },
  { id: 4, name: '膝关节运动康复', cat: '运动康复', time: '50分钟', tag: '到店康复', price: 328, old: 388, sold: 3420, img: '/assets/service-knee.png', desc: '手法治疗 + 功能训练' },
  { id: 5, name: '颈肩腰放松疗程', cat: '运动放松', time: '45分钟', tag: '到店康复', price: 268, old: 318, sold: 4105, img: '/assets/service-back.png', desc: '筋膜松解，缓解久坐劳损' },
]

export function serviceDetailHtml(s) {
  return `
<h3>项目介绍</h3>
<p>${s.name}由门店持证康复师一对一完成，单次时长约 <strong>${s.time}</strong>。${s.desc}，结合个人情况给出可执行的康复建议。</p>
<img src="${s.img}" alt="${s.name}现场" />
<h3>适合人群</h3>
<ul>
  <li>运动后出现疼痛、关节不适或活动受限者</li>
  <li>希望系统了解身体状态的青少年及运动爱好者</li>
  <li>术后或伤后需要阶段性复查评估者</li>
</ul>
<h3>使用说明</h3>
<p>购买成功后，在「订单详情」中选择门店、康复师与时间完成预约；到店出示核销码即可使用。订单有效期 90 天，未使用可随时申请退款。</p>
<p>请穿着宽松运动服到店，青少年需监护人陪同。</p>`
}

export const coaches = [
  { id: 1, name: '林教练', title: '资深康复师', years: 9, rating: '4.9', reviews: 128, served: 2860, img: '/assets/coach-lin.png', skills: ['运动损伤', '膝踝康复', '体态矫正'] },
  { id: 2, name: '赵教练', title: '康复治疗师', years: 7, rating: '4.9', reviews: 96, served: 1930, img: '/assets/coach-zhao.png', skills: ['青少年脑科学', '儿童体适能', '协调训练'] },
  { id: 3, name: '陈教练', title: '运动康复师', years: 6, rating: '4.8', reviews: 112, served: 1715, img: '/assets/coach-chen.png', skills: ['运动营养', '肩颈放松', '跑步康复'] },
]

export const stores = [
  { id: 1, name: '静安运动康复中心', addr: '静安区南京西路 1266 号恒隆广场 5F', dist: '1.2km', hours: '09:00-21:00', rating: '4.9', img: '/assets/store-jingan.png', open: true },
  { id: 2, name: '徐汇运动康复中心', addr: '徐汇区漕溪北路 88 号圣爱大厦 3F', dist: '4.6km', hours: '09:00-21:00', rating: '4.8', img: '/assets/store-xuhui.png', open: true },
  { id: 3, name: '浦东青少年运动评估中心', addr: '浦东新区世纪大道 1192 号 2F', dist: '8.3km', hours: '10:00-20:00', rating: '4.9', img: '/assets/service-brain.png', open: false },
]

export const products = [
  { id: 1, name: '深层肌肉放松泡沫轴', sub: '高密度 EVA · 3D 浮点', price: 129, old: 169, sold: 2380, img: '/assets/product-roller.png', tag: '康复师推荐' },
  { id: 2, name: '青少年成长营养蛋白粉', sub: '乳清蛋白 + 钙铁锌', price: 239, old: 299, sold: 1560, img: '/assets/product-protein.png', tag: '营养评估同款' },
  { id: 3, name: '弹力阻力带三件套', sub: '轻 / 中 / 重 三档阻力', price: 69, old: 99, sold: 4210, img: '/assets/product-band.png', tag: '热销' },
  { id: 4, name: '运动护膝支撑带', sub: '加压稳定 · 透气亲肤', price: 159, old: 199, sold: 1890, img: '/assets/product-knee.png', tag: '新品' },
]

export const notices = [
  { id: 1, title: '青少年运动脑科学评估暑期专场开放预约', date: '2026-12-06', tag: '活动', cover: '/assets/service-brain.png', sum: '针对 6-16 岁青少年，专注力、协调性、反应力三维测评，名额有限。' },
  { id: 2, title: '徐汇运动康复中心焕新升级，正式恢复营业', date: '2026-12-02', tag: '门店', cover: '/assets/store-xuhui.png', sum: '新增体态评估室与儿童体适能训练区，开业期间评估享 8 折。' },
  { id: 3, title: '冬季运动损伤预防指南：跑步爱好者必读', date: '2026-11-28', tag: '科普', cover: '/assets/service-injury.png', sum: '低温环境下肌肉弹性下降，热身与恢复的五个关键点。' },
  { id: 4, title: '平台服务协议与隐私政策更新说明', date: '2026-11-20', tag: '公告', cover: '', sum: '我们更新了个人健康信息的存储与使用说明，请您知悉。' },
]

export const bookings = [
  { id: 'LF20261208001', service: services[0], coach: coaches[1], store: stores[0], date: '12月10日 周四', time: '14:00-15:30', status: 'pending', statusText: '待服务' },
  { id: 'LF20261203017', service: services[3], coach: coaches[0], store: stores[0], date: '12月05日 周六', time: '10:00-10:50', status: 'done', statusText: '已完成' },
  { id: 'LF20261125032', service: services[2], coach: coaches[2], store: stores[1], date: '11月27日 周五', time: '16:00-16:45', status: 'done', statusText: '已完成' },
  { id: 'LF20261118009', service: services[4], coach: coaches[2], store: stores[1], date: '11月20日 周五', time: '19:00-19:45', status: 'cancel', statusText: '已取消' },
]

export const afterSales = [
  { no: 'AS20261118001', type: '服务订单', status: '售后中', name: '膝关节运动康复', desc: '50 分钟 · 剩余 2 次', reason: '计划有变，暂不需要', amount: 656, time: '2026-11-18 10:32:00', needReturn: false },
  { no: 'AS20261102003', type: '服务订单', status: '售后完成', name: '筋膜放松体验卡', desc: '3 次卡 · 剩余 1 次', reason: '门店/时间不合适', amount: 233, time: '2026-11-02 18:10:00', needReturn: false },
  { no: 'AS20261028005', type: '服务订单', status: '售后驳回', name: '颈肩腰放松疗程', desc: '45 分钟 · 已全部使用', reason: '服务体验不满意', amount: 268, time: '2026-10-28 09:20:00', needReturn: false },
  { no: 'AS20261118006', type: '商品订单', status: '售后中', name: '深层肌肉放松泡沫轴', desc: '标准款 33cm × 1', reason: '商品质量问题', amount: 129, time: '2026-11-18 11:05:00', needReturn: true },
  { no: 'AS20261020002', type: '商品订单', status: '售后完成', name: '运动恢复筋膜球', desc: '标准款 × 2', reason: '其他', amount: 118, time: '2026-10-20 16:40:00', needReturn: true },
]
