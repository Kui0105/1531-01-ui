import { reactive } from 'vue'
import { PARTS, GB, K_QUESTIONS, KB5_ROWS, KB5_OPTS, KB6_ROWS, KB6_OPTS, N_QUESTIONS } from './injuryData.js'

export { PARTS }

export const picks = (a) => {
  const v = a.e1
  const arr = Array.isArray(v) ? v : v ? [v] : []
  return arr.filter((p) => PARTS.includes(p))
}
const listParts = (a) => (picks(a).length ? picks(a) : ['膝'])
const withUntested = (opts) => (opts.includes('未测') ? opts : opts.concat(['未测']))

export function buildSteps(a) {
  return [
    { code: 'A', title: '建档与基本信息', desc: '先留个底。年龄 ≤16 岁会自动把原始反射列入必做。', blocks: [
      { type: 'fields', items: [
        { k: 'client', t: 'A1 姓名', ph: '请输入姓名' },
        { k: 'age', t: 'A3 年龄', ph: '岁', inputType: 'number' },
        { k: 'heightCm', t: '身高（cm）', ph: '请输入身高', inputType: 'number' },
        { k: 'weightKg', t: '体重（kg）', ph: '请输入体重', inputType: 'number', bmiAfter: true },
        { k: 'mri', t: 'MRI 检查与结果', ph: '填写检查部位、日期或检查结果' },
        { k: 'bodyFat', t: '体脂率（%）', ph: '请输入体脂率', inputType: 'number' },
        { k: 'visceralFat', t: '内脏脂肪', ph: '请输入内脏脂肪数值', inputType: 'number' },
        { k: 'tel', t: 'A5 联系电话', ph: '选填', inputType: 'tel' },
        { k: 'assessor', t: 'A11 评估师', ph: '填写人' },
        { k: 'date', t: 'A12 评估日期', ph: '如 2026.10.23' },
      ] },
      { type: 'q', items: [
        { k: 'a2', t: 'A2 性别', type: 'choice', opts: ['男', '女'] },
        { k: 'a6', t: 'A6 职业与运动专项', type: 'chips', opts: ['久坐办公', '体力劳动', '学生', '跑步', '球类', '力量训练', '格斗', '冰雪', '舞蹈'] },
        { k: 'a7', t: 'A7 每周训练频次', type: 'choice', opts: ['不运动', '1–2 次', '3–4 次', '5 次以上'] },
        { k: 'a8', t: 'A8 单次训练时长', type: 'choice', opts: ['小于 30 分钟', '30–60 分钟', '1–2 小时', '大于 2 小时'] },
        { k: 'a9', t: 'A9 惯用侧', type: 'choice', opts: ['右', '左', '双侧'] },
      ] },
    ] },
    { code: 'B', title: '困扰与身体状况', desc: '客户原话优先。这一组里的重点信号会直接影响结论分层。', blocks: [
      { type: 'q', items: [
        { k: 'b1', t: 'B1 本次最困扰你的问题（客户原话）', type: 'textarea', ph: '一句话，限 50 字', max: 50 },
        { k: 'b2', t: 'B2 不适起始时间', type: 'choice', opts: ['小于 3 天', '3–7 天', '1–4 周', '1–3 月', '3–6 月', '大于 6 月'] },
        { k: 'b3', t: 'B3 出现方式', type: 'choice', opts: ['突然出现（有明确动作）', '逐渐出现（说不清诱因）', '手术后', '反复出现'] },
        { k: 'b4', t: 'B4 发生情境', type: 'chips', opts: ['扭转', '落地', '撞击', '长期重复用力', '姿势代偿', '手术后', '不清楚'], none: '不清楚' },
        { k: 'b5', t: 'B5 是否拍过片 / 做过检查', type: 'choice', opts: ['没做过', '做过'] },
        { k: 'b5a', t: 'B5a 检查结果', type: 'text', ph: '如：磁共振提示半月板 II 度信号', when: () => a.b5 === '做过' },
        { k: 'b6', t: 'B6 同部位既往受伤次数', type: 'choice', opts: ['无', '1 次', '2 次', '3 次以上'] },
        { k: 'b7', t: 'B7 是否有过手术', type: 'choice', opts: ['无', '有'] },
        { k: 'b7a', t: 'B7a 手术部位与年份', type: 'text', ph: '如：右膝前交叉韧带重建 2024', when: () => a.b7 === '有' },
        { k: 'b8', t: 'B8 长期身体状况', type: 'chips', opts: ['血压偏高', '血糖偏高', '心脏不适', '免疫系统问题', '骨密度偏低', '有血栓情况', '曾有重大疾病', '均无'], none: '均无' },
        { k: 'b9', t: 'B9 当前长期使用的产品', type: 'choice', opts: ['无', '抗凝类产品', '激素类产品', '止痛类产品', '其他'] },
        { k: 'b10', t: 'B10 女性专项（男性跳过不填）', type: 'choice', opts: ['未孕', '孕期', '产后小于 6 月', '产后 6–12 月'] },
        { k: 'b11', t: 'B11 重点关注信号', type: 'chips', opts: ['不明原因体重下降', '夜间静息时不适加重', '不明原因发热', '排便排尿控制变化', '进行性力量下降', '会阴区麻木', '外伤后明显变形', '以上均无'], none: '以上均无', hint: '任一勾选 → 结论直接判红，建议先做联合检查', warn: true },
      ] },
    ] },
    { code: 'C', title: '不适矩阵', desc: '四个场景各给一个 0–10，取最高值算不适负荷。', blocks: [
      { type: 'q', items: [
        { k: 'c0', t: 'C0 目前是否存在不适', type: 'choice', opts: ['有', '无'] },
        { k: 'cArea', t: '不适部位（最多写 3 个）', type: 'text', ph: '如：右膝前侧、右臀', when: () => a.c0 !== '无' },
        ...[['c1v', 'C1 静止时不适'], ['c2v', 'C2 按压时不适'], ['c3v', 'C3 日常生活最高不适'], ['c4v', 'C4 运动专项最高不适']].map(([k, t]) => (
          { k, t: `${t}（0–10）`, type: 'scale', min: 0, max: 10, left: '无', right: '极重', when: () => a.c0 !== '无' })),
        { k: 'c3', t: 'C3 哪些日常动作会引起不适', type: 'chips', opts: ['站立', '步行', '上梯', '下梯', '蹲起', '久坐', '弯腰', '穿衣', '梳头', '提物', '拧毛巾', '打字'], when: () => a.c0 !== '无' },
        { k: 'c4', t: 'C4 哪些运动动作会引起不适', type: 'chips', opts: ['跑步', '跳起', '落地', '变向', '投掷', '挥拍', '踢球', '深蹲', '硬拉', '卧推'], when: () => a.c0 !== '无' },
        { k: 'c5', t: 'C5 不适的感觉类型', type: 'chips', opts: ['酸', '刺', '胀', '撕裂感', '牵拉感', '发热感', '麻木', '电击感'], when: () => a.c0 !== '无' },
        { k: 'c6', t: 'C6 不适出现规律', type: 'choice', opts: ['仅活动中', '活动后', '持续存在', '夜间加重'], when: () => a.c0 !== '无' },
      ] },
    ] },
    { code: 'D', title: '康复目标', desc: '目标决定周期，也决定要不要解锁专项动作复现。', blocks: [
      { type: 'q', items: [
        { k: 'd1', t: 'D1 康复目标档位', type: 'choice', opts: ['缓解不适', '恢复日常生活', '恢复低强度运动', '恢复高强度竞技'] },
        { k: 'd2', t: 'D2 期望周期', type: 'choice', opts: ['2 周内', '1 个月', '2–3 个月', '无明确限制'] },
        { k: 'd3', t: 'D3 每周可投入时间', type: 'choice', opts: ['小于 2 小时', '2–4 小时', '4–6 小时', '大于 6 小时'] },
        { k: 'd4', t: 'D4 执行能力自评', type: 'choice', opts: ['高（能每天做）', '中（每周 3–4 次）', '低（不确定）'] },
        { k: 'd5', t: 'D5 比赛 / 考核节点', type: 'choice', opts: ['无', '有'] },
        { k: 'd5a', t: 'D5a 节点日期', type: 'text', ph: '如 2026.11.08', when: () => a.d5 === '有' },
      ] },
    ] },
    { code: 'E', title: '部位分流', desc: '最多选 2 个部位，按点选顺序决定后面出几组专项。', blocks: [
      { type: 'q', items: [
        { k: 'e1', t: 'E1 本次主要评估部位（最多选 2 个）', type: 'chips', max: 2, ordered: true, opts: PARTS, hint: '按点选顺序排列：第 1 个对应专项 1，第 2 个对应专项 2' },
      ] },
    ] },
    { code: 'F', title: '局部观察', desc: '每个选中部位各记一组：温度、周径、差值。', blocks: listParts(a).flatMap((p, i) => {
      const pts = Array.isArray(a[`f${i}_f2`]) ? a[`f${i}_f2`].filter((x) => x !== '以上均未测') : []
      return [
        { type: 'sub', t: `部位 ${i + 1}：${p}` },
        { type: 'q', items: [
          { k: `f${i}_f1`, t: `F1 局部温度（${p}）`, type: 'choice', opts: ['正常', '偏高', '偏低'] },
          { k: `f${i}_f2`, t: 'F2 周径测量点（可多选）', type: 'chips', opts: ['髌骨中点', '髌骨上 5cm', '髌骨上 10cm', '髌骨上 20cm', '内踝水平', '小腿最粗处', '上臂中点', '前臂最粗处', '以上均未测'], none: '以上均未测' },
        ] },
        ...pts.map((pt) => ({ type: 'pair', t: `周径：${pt}`, items: [
          { k: `f${i}_f2L_${pt}`, t: '左侧 cm', ph: '如 36.5' },
          { k: `f${i}_f2R_${pt}`, t: '右侧 cm', ph: '如 38.2' },
        ] })),
        { type: 'q', items: [
          { k: `f${i}_f3`, t: `F3 双侧周径差（${p}）`, type: 'choice', opts: ['小于 1cm', '1–2cm', '大于 2cm', '未测'] },
        ] },
      ]
    }) },
    { code: 'G', title: '专项检查', desc: '按 E1 的点选顺序，选几个部位就答几组；未选中的部位不出现。', blocks: listParts(a).flatMap((p, i) => {
      const b = GB[p]
      const out = [{ type: 'sub', t: `（${i + 1}）${b.code}　${p}` }]
      b.screen.forEach((s) => out.push({ type: 'q', items: [
        { k: `g${i}_${s.k}`, t: s.t, type: 'chips', opts: withUntested([...s.opts, s.none]), none: [s.none, '未测'], hint: '未勾选任何一项 = 阴性', warn: s.bone || s.nerve },
      ] }))
      b.single.forEach((s) => out.push({ type: 'q', items: [
        { k: `g${i}_${s.k}`, t: s.t, type: 'choice', opts: withUntested(s.opts) },
      ] }))
      if (b.rom.length) out.push({ type: 'grid', t: '关节活动度（主动）', key: `g${i}_rom`, rows: b.rom.map((x) => ({ k: b.code + x, t: x })), cols: ['正常', '受限', '未测'], bad: '受限' })
      if (b.str.length) out.push({ type: 'grid', t: '肌力 / 反射', key: `g${i}_str`, rows: b.str.map((x) => ({ k: b.code + x, t: x })), cols: ['正常', '下降', '未测'], bad: '下降' })
      out.push({ type: 'q', items: [{ k: `g${i}_note`, t: '本节备注（对侧、弹响、代偿等）', type: 'textarea', ph: '选填' }] })
      return out
    }) },
    { code: 'H', title: '骨关节排列与体态', desc: '看站姿与力线；有侧弯才填分度。', blocks: [
      { type: 'q', items: [
        { k: 'h1', t: 'H1 骨关节排列与体态', type: 'chips', opts: ['扁平足', '跟骨内翻', '跟骨外翻', '踇外翻', 'X 型腿', 'O 型腿', '内八', '外八', '膝过伸', '骨盆前倾', '骨盆后倾', '骨盆侧倾', '骨盆旋转', '重心分布异常', '脊柱侧弯', '以上均无'], none: '以上均无' },
        { k: 'h2', t: 'H2 侧弯分度', type: 'choice', opts: ['未测', '小于 10°', '10–20°', '大于 20°'], when: () => Array.isArray(a.h1) && a.h1.includes('脊柱侧弯') },
      ] },
    ] },
    { code: 'I-J', title: '动作与步态', desc: '按部位解锁上肢与下肢动作，下肢与躯干分支才做步态；做不了的项选「未测」。', blocks: motionBlocks(a) },
    { code: 'K', title: '脑科学速查', desc: '6 道题，约 2 分钟。三色判定：未见异常 / 建议观察 / 建议深评。', blocks: [
      { type: 'q', items: K_QUESTIONS.map((q, i) => ({ k: q.k, t: `${i + 1} · ${q.area}　${q.t}`, type: 'choice', cols: 1, opts: q.opts.map((o) => o.v), hint: q.hint })) },
      { type: 'sub', t: '5 · 基底节　膝跳反射下落（左右各一项）' },
      { type: 'note', t: '下落卡顿提示肌张力调节异常，与基底节功能相关。由康复师现场操作并勾选。' },
      { type: 'list', rows: KB5_ROWS, cols: KB5_OPTS.map((o) => o.v) },
      { type: 'sub', t: '6 · 原始反射（可选评 · 16 岁以下必评估）' },
      { type: 'note', t: '逐项检查是否残留，不必每项都评；不评的项选「跳过」，成年人可整题留空。「疑似」= 疑似残留，「明显」= 残留明显。' },
      { type: 'list', rows: KB6_ROWS, cols: KB6_OPTS },
    ] },
    { code: 'L', title: '营养速查', desc: '9 道题，约 2 分钟。三色判定：摄入良好 / 建议加强 / 缺口明显。', blocks: [
      { type: 'q', items: N_QUESTIONS.map((q, i) => ({ k: q.k, t: `${i + 1} · ${q.area}　${q.t}`, type: 'choice', cols: 1, opts: q.opts.map((o) => o.v), hint: q.hint })) },
    ] },
  ]
}

function motionBlocks(a) {
  const ps = picks(a)
  const upper = ps.some((p) => ['肩', '颈 / 上背', '肘 / 腕 / 手'].includes(p))
  const lower = ps.some((p) => ['腰 / 骶 / 骨盆', '髋 / 腹股沟', '膝', '踝 / 足'].includes(p))
  const chips = (k, t, opts) => ({ k, t, type: 'chips', opts: [...opts, '正常', '未测'], none: ['正常', '未测'] })
  const blocks = [{ type: 'q', items: [
    { k: 'i1l', t: 'I1 单脚站（睁眼·平地）左', type: 'choice', opts: ['30 秒以上', '20–30 秒', '10–20 秒', '10 秒以下', '未测'] },
    { k: 'i1r', t: 'I1 单脚站（睁眼·平地）右', type: 'choice', opts: ['30 秒以上', '20–30 秒', '10–20 秒', '10 秒以下', '未测'] },
    { k: 'i2l', t: 'I2 单脚站（闭眼）左', type: 'choice', opts: ['15 秒以上', '10–15 秒', '5–10 秒', '5 秒以下', '未测'] },
    { k: 'i2r', t: 'I2 单脚站（闭眼）右', type: 'choice', opts: ['15 秒以上', '10–15 秒', '5–10 秒', '5 秒以下', '未测'] },
    { k: 'i3', t: 'I3 单脚站 10 秒稳定（足→躯干）', type: 'choice', opts: ['双侧都能', '仅一侧能', '都不能', '未测'] },
    { k: 'i3a', t: 'I3a 失稳环节', type: 'chips', opts: ['足踝控制', '膝晃动', '髋控制', '躯干侧倾', '上肢代偿', '依赖视觉', '未测'], none: '未测', when: () => a.i3 && a.i3 !== '双侧都能' && a.i3 !== '未测' },
    { k: 'i4', t: 'I4 双侧站立重心', type: 'choice', opts: ['居中', '偏左', '偏右', '偏前', '偏后', '未测'] },
    { k: 'i5', t: 'I5 步行重心', type: 'choice', opts: ['居中', '偏左', '偏右', '偏前', '偏后', '未测'] },
    chips('i6', 'I6 双侧下蹲', ['左侧塌陷', '右侧塌陷', '膝内扣', '足外翻', '躯干前倾', '躯干侧倾', '重心偏移', '足跟抬起', '不适']),
    chips('i7', 'I7 单侧下蹲', ['膝内扣', '足外翻', '躯干前倾', '躯干侧倾', '重心偏移', '足跟抬起', '不适']),
    chips('i8', 'I8 双脚跳跃摸高落地', ['落地声过大', '落地不稳', '膝内扣', '足外翻', '躯干失衡', '不适']),
    chips('i9', 'I9 单脚跳跃落地', ['落地声过大', '落地不稳', '膝内扣', '足外翻', '下肢排列异常', '不适']),
  ] }]
  if (upper) {
    blocks.push({ type: 'sub', t: '上肢解锁' })
    blocks.push({ type: 'q', items: [
      chips('i10', 'I10 墙壁天使', ['腰椎前凸', '耸肩', '屈肘', '不适']),
      chips('i11', 'I11 四足跪撑', ['肘伸不直', '腕背伸受限', '塌腰', '拱腰', '耸肩', '翼状肩', '不适']),
      chips('i12', 'I12 靠墙肩屈', ['腰椎前凸', '耸肩', '屈肘', '不适']),
    ] })
  }
  if (a.d1 === '恢复高强度竞技') blocks.push({ type: 'q', items: [{ k: 'i13', t: 'I13 专项动作复现', type: 'text', ph: '动作名称 + 结果' }] })
  if (lower) {
    blocks.push({ type: 'sub', t: 'J 步态测试' })
    blocks.push({ type: 'q', items: [
      { k: 'j1', t: 'J1 足踝过渡', type: 'choice', opts: ['有过渡', '无过渡', '未测'] },
      { k: 'j2', t: 'J2 膝关节', type: 'choice', opts: ['正常', '伸直受限', '屈曲受限', '未测'] },
      { k: 'j3', t: 'J3 髋关节', type: 'choice', opts: ['正常', '伸直受限', '屈曲受限', '未测'] },
      { k: 'j4', t: 'J4 骨盆', type: 'choice', opts: ['正常', '侧倾', '旋转', '未测'] },
      { k: 'j5', t: 'J5 支撑时间', type: 'choice', opts: ['正常', '缩短', '未测'] },
    ] })
  }
  return blocks
}

export function bmiOf(a) {
  const h = +a.heightCm / 100
  const w = +a.weightKg
  if (!h || !w) return ''
  return (w / (h * h)).toFixed(1)
}

const scoreBy = (n, cuts) => (n <= 0 ? 0 : n <= cuts[0] ? 1 : n <= cuts[1] ? 2 : 3)
const noneList = (n) => (Array.isArray(n) ? n : [n])

function branchStats(a) {
  let pos = 0, romLimit = 0, strDown = 0
  listParts(a).forEach((p, i) => {
    const b = GB[p]
    b.screen.forEach((s) => {
      const v = a[`g${i}_${s.k}`]
      if (Array.isArray(v)) pos += v.filter((x) => x !== s.none && x !== '未测').length
    })
    b.single.forEach((s) => { const v = a[`g${i}_${s.k}`]; if (v && (s.bad || []).includes(v)) pos += 1 })
    b.rom.forEach((x) => { if (a[`g${i}_rom_${b.code}${x}`] === '受限') romLimit += 1 })
    b.str.forEach((x) => { if (a[`g${i}_str_${b.code}${x}`] === '下降') strDown += 1 })
  })
  return { pos, romLimit, strDown }
}

export const GRADE_COLOR = { 绿: '#7fc79b', 黄: '#e5c46b', 橙: '#e29a4e', 红: '#d9705f' }

export function evaluate(a) {
  const { pos, romLimit, strDown } = branchStats(a)
  const vas = Math.max(+(a.c1v || 0), +(a.c2v || 0), +(a.c3v || 0), +(a.c4v || 0))
  const P = scoreBy(vas, [5, 7])
  const R = scoreBy(romLimit, [2, 4])
  const M = scoreBy(strDown, [2, 4])
  const S = scoreBy(pos, [1, 2])
  const fnBad = ['i1l', 'i1r', 'i2l', 'i2r'].filter((k) => ['20–30 秒', '10–20 秒', '10 秒以下', '10–15 秒', '5–10 秒', '5 秒以下'].includes(a[k])).length
    + (a.i3 && a.i3 !== '双侧都能' && a.i3 !== '未测' ? 1 : 0)
    + ['i4', 'i5'].filter((k) => a[k] && a[k] !== '居中' && a[k] !== '未测').length
    + ['i6', 'i7', 'i8', 'i9'].filter((k) => Array.isArray(a[k]) && a[k].some((x) => x !== '未测' && x !== '正常')).length
    + ['j1', 'j2', 'j3', 'j4', 'j5'].filter((k) => a[k] && !['正常', '有过渡', '未测'].includes(a[k])).length
  const F = scoreBy(fnBad, [2, 4])
  const total = P + R + M + S + F

  let gName = '绿', gLabel = '功能良好', gSub = '预防性训练方案，3 个月复评。'
  if (total >= 4) { gName = '黄'; gLabel = '轻中度受限'; gSub = '4–6 周干预，2 周复评。' }
  if (total >= 8) { gName = '橙'; gLabel = '中重度受限'; gSub = '6–12 周联合干预，4 周复评。' }
  if (total >= 12) { gName = '红'; gLabel = '明显受限'; gSub = '先做联合检查，稳定后再介入。' }

  const rf = []
  const b11 = Array.isArray(a.b11) ? a.b11.filter((x) => x !== '以上均无') : []
  if (b11.length) rf.push(`重点信号：${b11.join('、')}`)
  let bone = 0
  listParts(a).forEach((p, i) => GB[p].screen.filter((s) => s.bone).forEach((s) => {
    const v = a[`g${i}_${s.k}`]
    if (Array.isArray(v)) bone += v.filter((x) => x !== s.none && x !== '未测').length
  }))
  if (bone) rf.push('骨性筛查阳性，建议先拍片确认')
  const gt3 = listParts(a).some((p, i) => p === '肌肉拉伤 / 软组织' && (a[`g${i}_GT2`] || '').includes('III'))
  if (gt3) rf.push('拉伤 III 度，禁止负荷测试')
  const nerveSigns = []
  if (b11.includes('进行性力量下降')) nerveSigns.push('进行性力量下降')
  if (Array.isArray(a.c5) && a.c5.includes('麻木')) nerveSigns.push('麻木')
  if (nerveSigns.length >= 2) rf.push(`神经相关表现 ${nerveSigns.join('、')}`)
  if (['孕期', '产后小于 6 月'].includes(a.b10)) rf.push('孕期 / 产后小于 6 月，腰骶骨盆手法不用')
  if (b11.length || bone || gt3) { gName = '红'; gLabel = '先排查'; gSub = '命中一票否决项：先联合检查，稳定后再进入训练。' }

  const kItems = K_QUESTIONS.map((q) => {
    const v = a[q.k]
    const o = q.opts.find((x) => x.v === v)
    return { area: q.area, ans: v || '', g: o ? o.g : null }
  })
  const k5L = a.kb5L || '', k5R = a.kb5R || ''
  kItems.push({
    area: '基底节',
    g: k5L === '下落有卡顿' || k5R === '下落有卡顿' ? 2 : k5L || k5R ? 0 : null,
    ans: [k5L && `左 ${k5L}`, k5R && `右 ${k5R}`].filter(Boolean).join('；'),
  })
  const k6done = KB6_ROWS.map((x) => a[x.k]).filter((v) => v && v !== '跳过')
  const k6marked = k6done.filter((v) => v === '明显').length
  const k6susp = k6done.filter((v) => v === '疑似').length
  kItems.push({
    area: '原始反射',
    g: !k6done.length ? null : k6marked ? 2 : k6susp ? 1 : 0,
    ans: !k6done.length ? '已跳过（成年人按需评估）' : `已评 ${k6done.length} 项${k6marked ? `，残留明显 ${k6marked} 项` : k6susp ? `，疑似残留 ${k6susp} 项` : '，均未检出'}`,
  })
  const kCount = [0, 1, 2].map((g) => kItems.filter((it) => it.g === g).length)
  const kDone = kCount[0] + kCount[1] + kCount[2]
  const kLevel = kCount[2] ? '建议深评' : kCount[1] ? '建议观察' : kDone ? '未见异常' : '未评估'

  const nItems = N_QUESTIONS.map((q) => {
    const v = a[q.k]
    const o = q.opts.find((x) => x.v === v)
    return { area: q.area, ans: v || '', g: o ? o.g : null }
  })
  const nCount = [0, 1, 2].map((g) => nItems.filter((it) => it.g === g).length)
  const nDone = nCount[0] + nCount[1] + nCount[2]
  const nLevel = nCount[2] ? '缺口明显' : nCount[1] ? '建议加强' : nDone ? '摄入良好' : '未填写'

  const psList = listParts(a)
  const mul = psList.length > 1
  const issues = []
  psList.forEach((p, i) => {
    const bb = GB[p]
    const pre = mul ? `${p}｜` : ''
    bb.screen.forEach((s) => {
      const v = a[`g${i}_${s.k}`]
      if (Array.isArray(v)) v.filter((x) => x !== s.none && x !== '未测').forEach((x) => issues.push(pre + x))
    })
    bb.single.forEach((s) => { const v = a[`g${i}_${s.k}`]; if (v && (s.bad || []).includes(v)) issues.push(`${pre}${s.t.split(' ')[1]}：${v}`) })
    bb.rom.forEach((x) => { if (a[`g${i}_rom_${bb.code}${x}`] === '受限') issues.push(`${pre}${x}活动度受限`) })
    bb.str.forEach((x) => { if (a[`g${i}_str_${bb.code}${x}`] === '下降') issues.push(`${pre}${x}力量下降`) })
  })

  let weeks = '4–6 周', recheck = '2 周', freq = '2 次/周', days = 14
  if (total >= 8) { weeks = '6–12 周'; recheck = '4 周'; freq = '2–3 次/周'; days = 28 }
  if (total >= 12) { weeks = '先联合检查'; recheck = '1 周'; freq = '待定'; days = 7 }
  if (total <= 3) { weeks = '8–12 周（预防）'; recheck = '3 个月'; freq = '1 次/周'; days = 84 }
  const nd = new Date(Date.now() + days * 864e5)
  const nextStr = `${nd.getMonth() + 1} 月 ${nd.getDate()} 日`

  const areaTxt = psList.join(' + ')
  const romTxt = psList.map((p, i) => GB[p].rom.filter((x) => a[`g${i}_rom_${GB[p].code}${x}`] === '受限').map((x) => (mul ? `${p}｜${x}` : x)).join('、')).filter(Boolean).join('、')
  const strTxt = psList.map((p, i) => GB[p].str.filter((x) => a[`g${i}_str_${GB[p].code}${x}`] === '下降').map((x) => (mul ? `${p}｜${x}` : x)).join('、')).filter(Boolean).join('、')
  const f1Hot = psList.some((p, i) => a[`f${i}_f1`] === '偏高')
  const plan = [
    ['手法', `${areaTxt}软组织松解${romTxt ? `（围绕 ${romTxt} 方向）` : '（压痛最明显处）'}，每处 3–5 分钟，中等压力。`],
    ['关节松动', romTxt ? `${romTxt}：Maitland Ⅱ–Ⅲ 级，每方向 2 组 × 30 秒。` : '未见明显受限，做生理性活动维持即可。'],
    ['物理因子', f1Hot ? '冷疗 15 分钟 + 气压循环；训练后先冷后放。' : '热疗 15 分钟 + 聚焦式冲击波（局部压痛明显处，每周 1 次）。'],
    ['运动训练', `${psList.map((p) => `${p}：${FUNC[p].slice(0, 2).join(' + ')}`).join('；')}；${strTxt ? `重点补 ${strTxt}：` : ''}每项 3 组、组间 60 秒，以最后 2 次略吃力为度。`],
    ['贴扎', psList.map((p) => TAPE[p]).join('；')],
    ['居家', psList.map((p) => HOME[p]).join('；')],
    ['护具', psList.map((p) => BRACE[p]).join('；')],
  ]

  return { pos, vas, P, R, M, S, F, total, gName, gLabel, gSub, rf, kItems, kCount, kLevel, nItems, nCount, nLevel, topIssues: issues.slice(0, 4), weeks, recheck, freq, nextStr, plan }
}

const FUNC = {
  '肩': ['肩胛稳定训练', '肩袖力量训练'], '颈 / 上背': ['深层颈屈肌耐力训练', '肩胛后缩控制训练'], '肘 / 腕 / 手': ['前臂力量训练', '腕关节稳定训练'],
  '腰 / 骶 / 骨盆': ['核心稳定训练', '髋铰链控制训练'], '髋 / 腹股沟': ['髋外展外旋力量训练', '单腿稳定训练'], '膝': ['膝关节稳定训练', '股四头肌力量训练'],
  '踝 / 足': ['踝关节本体感觉训练', '小腿三头肌力量训练'], '肌肉拉伤 / 软组织': ['离心力量训练', '局部稳定性训练'],
}
const TAPE = { '肩': '肩关节肌效贴（肩袖减压）', '颈 / 上背': '颈胸段肌效贴', '肘 / 腕 / 手': '腕关节肌效贴', '腰 / 骶 / 骨盆': '腰骶肌效贴', '髋 / 腹股沟': '髋周肌效贴', '膝': '髌骨带 / 膝周肌效贴', '踝 / 足': '踝关节肌效贴（韧带支持）', '肌肉拉伤 / 软组织': '拉伤部位肌效贴' }
const HOME = { '肩': '弹力带外旋 + 墙面滑动，各 2 组', '颈 / 上背': '收下巴 10 次 × 2 组 + 胸椎伸展', '肘 / 腕 / 手': '握力球 + 腕背伸弹力带，各 15 次', '腰 / 骶 / 骨盆': '死虫 10 次 × 2 组 + 臀桥 15 次', '髋 / 腹股沟': '侧卧髋外展 15 次 × 2 组', '膝': '靠墙静蹲 3 × 40 秒 + 直腿抬高 15 次', '踝 / 足': '提踵 15 次 × 2 组 + 单脚站 30 秒', '肌肉拉伤 / 软组织': '等长收缩 5 × 30 秒，无痛范围' }
const BRACE = { '肩': '肩袖护具（训练时）', '颈 / 上背': '颈托（短期）', '肘 / 腕 / 手': '护腕 / 肘束带', '腰 / 骶 / 骨盆': '腰围（负重时）', '髋 / 腹股沟': '无特殊', '膝': '髌骨加压带', '踝 / 足': '护踝（跑跳时）', '肌肉拉伤 / 软组织': '加压带' }

export { noneList }

/* 演示样例：未从表单进入报告页时展示 */
export const DEMO_ANSWERS = {
  client: '李先生', age: '32', a2: '男', assessor: '林教练', date: '2026.12.10', heightCm: '178', weightKg: '74',
  b11: ['以上均无'], c0: '有', c1v: 2, c2v: 5, c3v: 4, c4v: 6, e1: ['膝'],
  f0_f1: '正常', g0_GK2: ['关节线压痛阳性'], g0_GK5: '受限',
  'g0_rom_G-K屈曲': '受限', 'g0_str_G-K伸膝 30°': '下降', 'g0_str_G-K外展': '下降',
  i1l: '30 秒以上', i1r: '20–30 秒', i3: '仅一侧能', i6: ['膝内扣'], j2: '屈曲受限',
  kb1: '偶尔晕车', kb2: '每天吃', kb3: '反射正常', kb4: '两边一样大', kb5L: '正常下落', kb5R: '正常下落',
  nh1: '每天 1~2 餐有', nh2: '每餐有主食，训练前后会加', nh3: '随便吃点或偶尔不吃', nh4: '有吃但不到量', nh5: '渴了才喝',
  nh6: '运动后基本不补', nh7: '偶尔有', nh8: '基本不吃，也很少补充', nh9: '6 小时左右或不规律',
}

const STORE_KEY = 'lflx_injury_assess'
const load = () => { try { return JSON.parse(sessionStorage.getItem(STORE_KEY) || '{}') } catch { return {} } }
export const assessStore = reactive(load())
export const saveAssess = () => { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(assessStore)) } catch { /* 存储不可用时仅保留内存 */ } }
export const answersFor = (order) => {
  const key = order || 'demo'
  if (!assessStore[key]) assessStore[key] = {}
  return assessStore[key]
}
