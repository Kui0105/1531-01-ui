export const categories = ['全部', '运动放松', '运动康复', '运动脑科学', '运动营养']

export const services = [
  { id: 1, name: '青少年运动脑科学评估', cat: '运动脑科学', sub: '评估服务', time: '90分钟', tag: '评估', price: 598, old: 698, sold: 1260, img: '/assets/service-brain.png', desc: '专注力 · 协调性 · 反应力 多维测评' },
  { id: 2, name: '运动损伤精准评估', cat: '运动康复', sub: '评估服务', time: '60分钟', tag: '评估', price: 398, old: 458, sold: 2318, img: '/assets/service-injury.png', desc: '动作筛查 + 体态分析，找准伤因' },
  { id: 3, name: '青少年儿童营养评估', cat: '运动营养', sub: '评估服务', time: '45分钟', tag: '评估', price: 298, old: 368, sold: 986, img: '/assets/service-nutrition.png', desc: '体成分检测 + 膳食方案定制' },
  { id: 4, name: '膝关节运动康复', cat: '运动康复', sub: '康复服务', time: '50分钟', tag: '到店康复', price: 328, old: 388, sold: 3420, img: '/assets/service-knee.png', desc: '手法治疗 + 功能训练' },
  { id: 5, name: '颈肩腰放松疗程', cat: '运动放松', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 268, old: 318, sold: 4105, img: '/assets/service-back.png', desc: '筋膜松解，缓解久坐劳损' },
  { id: 6, name: '放松评估', cat: '运动放松', sub: '评估服务', time: '45分钟', tag: '评估', price: 99, old: 129, sold: 1532, img: '/assets/cat-relax.png', desc: '肌肉紧张度与疲劳状态评估' },
  { id: 7, name: '筋膜放松体验卡', cat: '运动放松', sub: '康复服务', time: '3次卡', tag: '服务次卡', price: 699, old: 804, sold: 862, img: '/assets/service-back.png', desc: '筋膜松解 3 次，到店按次核销' },
  { id: 8, name: '术后评估', cat: '运动康复', sub: '评估服务', time: '60分钟', tag: '评估', price: 199, old: 259, sold: 734, img: '/assets/service-injury.png', desc: '术后功能恢复阶段评估' },
  { id: 9, name: '颈肩腰痛评估', cat: '运动康复', sub: '评估服务', time: '45分钟', tag: '评估', price: 159, old: 199, sold: 1108, img: '/assets/service-back.png', desc: '疼痛部位与体态成因评估' },
  { id: 12, name: '成人运动脑科学评估', cat: '运动脑科学', sub: '评估服务', time: '60分钟', tag: '评估', price: 199, old: 259, sold: 512, img: '/assets/service-brain.png', desc: '注意力、反应与协调能力测评' },
  { id: 11, name: '运动表现提升', cat: '运动脑科学', sub: '康复服务', time: '50分钟', tag: '到店康复', price: 298, old: 358, sold: 968, img: '/assets/service-knee.png', desc: '力量、速度与稳定性专项训练' },
  { id: 13, name: '专注力提升', cat: '运动脑科学', sub: '康复服务', time: '50分钟', tag: '到店康复', price: 298, old: 358, sold: 876, img: '/assets/cat-brain.png', desc: '运动干预提升专注与执行力' },
  { id: 10, name: '体态纠正', cat: '运动脑科学', sub: '康复服务', time: '50分钟', tag: '到店康复', price: 298, old: 358, sold: 1290, img: '/assets/cat-rehab.png', desc: '高低肩、圆肩驼背功能训练' },
  { id: 14, name: '睡眠压力管理', cat: '运动脑科学', sub: '康复服务', time: '50分钟', tag: '到店康复', price: 298, old: 358, sold: 643, img: '/assets/cat-brain.png', desc: '呼吸与放松训练改善睡眠' },
  { id: 15, name: '成人营养评估', cat: '运动营养', sub: '评估服务', time: '45分钟', tag: '评估', price: 129, old: 169, sold: 701, img: '/assets/service-nutrition.png', desc: '体成分检测与饮食习惯评估' },
  { id: 17, name: '肌骨关节养护', cat: '运动营养', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 238, old: 288, sold: 457, img: '/assets/cat-nutrition.png', desc: '关节与骨骼健康营养支持' },
  { id: 18, name: '体重管理', cat: '运动营养', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 238, old: 288, sold: 923, img: '/assets/cat-nutrition.png', desc: '运动 + 饮食双向体重管理' },
  { id: 19, name: '身高管理', cat: '运动营养', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 238, old: 288, sold: 615, img: '/assets/service-nutrition.png', desc: '青少年生长发育营养与运动' },
  { id: 20, name: '精英男士精力管理', cat: '运动营养', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 268, old: 318, sold: 402, img: '/assets/cat-nutrition.png', desc: '营养 + 训练改善精力与代谢' },
  { id: 21, name: '新活女士精力管理', cat: '运动营养', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 268, old: 318, sold: 536, img: '/assets/cat-nutrition.png', desc: '女性营养调理与活力提升方案' },
  { id: 22, name: '学习力管理', cat: '运动营养', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 238, old: 288, sold: 389, img: '/assets/service-nutrition.png', desc: '青少年脑营养与学习状态管理' },
  { id: 23, name: '睡眠及压力管理', cat: '运动营养', sub: '康复服务', time: '45分钟', tag: '到店康复', price: 238, old: 288, sold: 471, img: '/assets/cat-nutrition.png', desc: '膳食营养调节睡眠与压力' },
]

export const serviceSubCategories = ['评估服务', '康复服务']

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
  { id: 1, name: '静安运动康复中心', addr: '静安区南京西路 1266 号恒隆广场 5F', dist: '1.2km', hours: '09:00-21:00', rating: '4.9', img: '/assets/store-jingan.png', open: true,
    city: '上海市', type: '综合运动康复中心', phone: '021-5555-6818', rest: '独立休息区、更衣室、饮水区', equipment: '步态分析设备、力量训练架、平衡训练器', booking: '小程序线上预约 / 电话预约',
    gallery: ['/assets/store-jingan.png', '/assets/banner-training.png', '/assets/service-injury.png'], coachIds: [1, 2], serviceIds: [4, 5] },
  { id: 2, name: '徐汇运动康复中心', addr: '徐汇区漕溪北路 88 号圣爱大厦 3F', dist: '4.6km', hours: '09:00-21:00', rating: '4.8', img: '/assets/store-xuhui.png', open: true,
    city: '上海市', type: '运动功能训练门店', phone: '021-5555-6828', rest: '开放休息区、储物柜、饮水区', equipment: '功能训练架、弹力训练设备、关节活动训练器', booking: '小程序线上预约 / 电话预约',
    gallery: ['/assets/store-xuhui.png', '/assets/service-injury.png', '/assets/banner-training.png'], coachIds: [2, 3], serviceIds: [5, 4] },
  { id: 3, name: '浦东青少年运动评估中心', addr: '浦东新区世纪大道 1192 号 2F', dist: '8.3km', hours: '10:00-20:00', rating: '4.9', img: '/assets/service-brain.png', open: false,
    city: '上海市', type: '青少年运动评估门店', phone: '021-5555-6838', rest: '家长休息区、储物柜、饮水区', equipment: '感统训练器材、平衡评估设备、体态评估仪', booking: '小程序线上预约 / 电话预约',
    gallery: ['/assets/service-brain.png', '/assets/cat-brain.png', '/assets/banner-training.png'], coachIds: [2, 3], serviceIds: [1, 3] },
]

export const products = [
  { id: 1, name: '深层肌肉放松泡沫轴', sub: '高密度 EVA · 3D 浮点', price: 129, old: 169, sold: 2380, img: '/assets/product-roller.png', tag: '康复师推荐', cat: '康复用品', subCat: '筋膜放松' },
  { id: 2, name: '青少年成长营养蛋白粉', sub: '乳清蛋白 + 钙铁锌', price: 239, old: 299, sold: 1560, img: '/assets/product-protein.png', tag: '营养评估同款', cat: '运动营养', subCat: '营养补充' },
  { id: 3, name: '弹力阻力带三件套', sub: '轻 / 中 / 重 三档阻力', price: 69, old: 99, sold: 4210, img: '/assets/product-band.png', tag: '热销', cat: '训练器材', subCat: '力量训练' },
  { id: 4, name: '运动护膝支撑带', sub: '加压稳定 · 透气亲肤', price: 159, old: 199, sold: 1890, img: '/assets/product-knee.png', tag: '新品', cat: '康复用品', subCat: '护具支撑' },
  { id: 5, name: '运动恢复筋膜球', sub: '花生球 + 单球 · 深层按压', price: 59, old: 79, sold: 2860, img: '/assets/product-ball.png', tag: '康复推荐', cat: '康复用品', subCat: '按摩工具' },
]

export const notices = [
  {
    id: 1,
    title: '门店预约及服务安排公告',
    date: '2026-11-02',
    icon: 'calendar',
    sum: '服务安排与使用说明',
    body: ['为保障每位用户的康复服务体验，平台对门店预约及到店服务安排作如下说明。'],
    points: [
      { t: '提前签到', d: '预约到店请提前 10 分钟签到，便于康复师完成评估准备。' },
      { t: '改期与取消', d: '如需改期或取消，请至少提前 1 小时在「我的预约」中操作。' },
      { t: '迟到处理', d: '迟到超过 15 分钟，门店将视当日排班情况顺延或重新安排。' },
    ],
  },
  {
    id: 2,
    title: '运动康复服务流程说明',
    date: '2026-11-02',
    icon: 'activity',
    sum: '服务安排与使用说明',
    body: ['运动康复服务按「评估 - 方案 - 训练 - 复评」流程进行，帮助您科学、安全地恢复运动能力。'],
    points: [
      { t: '专业评估', d: '首次到店由康复师完成体态与功能评估，并填写评估资料表。' },
      { t: '定制方案', d: '根据评估报告制定个性化康复训练方案与服务周期。' },
      { t: '训练与复评', d: '按方案到店训练，阶段结束后复评并调整方案。' },
    ],
  },
  {
    id: 3,
    title: '会员积分与权益说明',
    date: '2026-11-02',
    icon: 'gift',
    sum: '服务安排与使用说明',
    body: ['会员在平台消费与参与活动可获得积分，积分可用于兑换优惠券及专属权益。'],
    points: [
      { t: '积分获取', d: '完成服务订单、商品订单及评价均可获得相应积分。' },
      { t: '积分使用', d: '积分可在「积分明细」中查看，并用于兑换优惠券。' },
      { t: '等级权益', d: '会员等级越高，可享受的折扣与生日福利越丰富。' },
    ],
  },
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
