export const staffPerformance = [
  {
    id: 'P01', name: '王店长', lv: '店长Ⅴ级', role: '门店店长', manager: true, img: '/assets/ip-xiaofan.png',
    grade: 'S', sat: 4.9, deduct: 0, teamRate: '78%', coef: 1.3,
    done: 132, goal: 120, unit: '人次',
    goals: [
      { l: '门店产值目标', done: 83000, goal: 100000 },
      { l: '门店营收目标', done: 76000, goal: 100000 },
    ],
    pay: [['基础薪酬', '3,600'], ['岗位津贴', '1,200'], ['绩效奖金', '960'], ['超额工时费', '600'], ['门店提成预估', '3,000']],
    total: '9,360',
  },
  {
    id: 'P02', name: '林教练', lv: '高级康复师Ⅲ', role: '康复师', img: '/assets/coach-lin.png',
    grade: 'A', sat: 4.9, deduct: 0, coef: 1.2,
    done: 120, goal: 120, unit: '人次',
    pay: [['基础薪酬', '2,200'], ['岗位津贴', '1,000'], ['绩效奖金', '960'], ['超额工时费', '600'], ['服务提成预估', '3,000']],
    total: '7,760',
  },
  {
    id: 'P03', name: '赵教练', lv: '高级康复师Ⅱ', role: '康复师', img: '/assets/coach-zhao.png',
    grade: 'B', sat: 4.8, deduct: 2, coef: 1.0,
    done: 96, goal: 110, unit: '人次',
    pay: [['基础薪酬', '2,000'], ['岗位津贴', '800'], ['绩效奖金', '480'], ['超额工时费', '0'], ['服务提成预估', '2,400']],
    total: '5,680',
  },
  {
    id: 'P04', name: '陈教练', lv: '高级康复师Ⅱ', role: '康复师', img: '/assets/coach-chen.png',
    grade: 'A', sat: 4.9, deduct: 0, coef: 1.2,
    done: 112, goal: 110, unit: '人次',
    pay: [['基础薪酬', '2,000'], ['岗位津贴', '800'], ['绩效奖金', '840'], ['超额工时费', '240'], ['服务提成预估', '2,800']],
    total: '6,680',
  },
]

export const findStaff = (id) => staffPerformance.find((s) => s.id === id) || staffPerformance[0]
