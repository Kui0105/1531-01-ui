<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import BookingCard from '../components/ManagerBookingCard.vue'

const nav = inject('nav')
const people = ['王店长', '林教练', '赵教练', '陈教练']
const who = ref(0)
const week = ref('本周')
const labels = ['一', '二', '三', '四', '五', '六', '日']
const weeks = ref({
  本周: [7, 8, 9, 10, 11, 12, 13].map((d, i) => ({ d, w: labels[i], rest: i === 6 })),
  下周: [14, 15, 16, 17, 18, 19, 20].map((d, i) => ({ d, w: labels[i], rest: i >= 5 })),
})
const days = computed(() => weeks.value[week.value])
const status = ref('全部')
const bookings = ref([
  { id: 'SO2026102501', name: '张女士', svc: '膝关节运动康复 · 50 分钟', time: '10:00', coach: '林教练', status: '待服务' },
  { id: 'SO2026110202', name: '李先生', svc: '运动损伤评估 · 60 分钟', time: '14:00', coach: '林教练', status: '待服务' },
  { id: 'SO2026110203', name: '李先生', svc: '运动损伤评估 · 60 分钟', time: '15:30', coach: '林教练', status: '待服务' },
  { id: 'SO2026110204', name: '陈先生', svc: '术后评估 · 60 分钟', time: '18:00', coach: '林教练', status: '待服务' },
  { id: 'SO2026110205', name: '王女士', svc: '颈肩腰放松疗程 · 50 分钟', time: '16:00', coach: '林教练', status: '服务中' },
  { id: 'SO2026110206', name: '王女士', svc: '颈肩腰放松疗程 · 50 分钟', time: '17:30', coach: '周店长', status: '待服务' },
  { id: 'SO2026110207', name: '张女士', svc: '膝关节运动康复 · 50 分钟', time: '15:00', coach: '林教练', status: '待核销' },
  { id: 'SO2026110208', name: '张女士', svc: '青少年/儿童运动脑科学评估 · 60 分钟', time: '10:00', coach: '康复师Ⅱ', status: '服务中' },
])
const shown = computed(() => bookings.value.filter((b) => status.value === '全部' || b.status === status.value))

function switchPerson() {
  who.value = (who.value + 1) % people.length
  nav.toast(`已切换至 ${people[who.value]}`)
}
function toggle(day) {
  if (week.value === '本周') return nav.toast('本周排班仅查看')
  day.rest = !day.rest
  nav.toast(`${day.d} 日设为${day.rest ? '休息' : '上班'}`)
}
</script>

<template>
  <AppScreen title="排班" tab="managerSchedule" role="manager" :back="false">
    <div class="pad stack">
      <section class="card card-pad">
        <div class="between">
          <span><b class="t-16">{{ people[who] }}</b> <span class="tag tag-blue">普通店长</span><span class="t-12 muted block">静安运动康复中心 · 个人排班</span></span>
          <button class="btn btn-line btn-sm" @click="switchPerson">切换人员</button>
        </div>
      </section>

      <section class="card card-pad">
        <div class="between">
          <h2 class="sec-title">排班日期</h2>
          <div class="seg" role="tablist" aria-label="周次">
            <button v-for="w in ['本周', '下周']" :key="w" role="tab" :aria-selected="week === w" :class="{ on: week === w }" @click="week = w">{{ w }}</button>
          </div>
        </div>
        <div class="days">
          <button v-for="d in days" :key="d.d" class="day" :class="{ rest: d.rest }" :aria-label="`${d.d} 日 周${d.w} ${d.rest ? '休息' : '上班'}`" @click="toggle(d)">
            <b class="num">{{ d.d }}</b><span>{{ d.w }}</span><small>{{ d.rest ? '休息' : '上班' }}</small>
          </button>
        </div>
        <p class="t-12 muted note">{{ week === '本周' ? '本周排班仅查看，' : '' }}下周可点击日期设置个人休息或上班。</p>
      </section>

      <div class="chips"><button v-for="s in ['全部', '待服务', '服务中', '待核销', '已完成']" :key="s" class="chip" :class="{ 'on-blue': status === s }" @click="status = s">{{ s }}</button></div>
      <section class="card card-pad">
        <BookingCard v-for="b in shown" :key="b.id" :booking="b" />
        <p v-if="!shown.length" class="empty t-13 muted">暂无{{ status }}的预约</p>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.block { display: block; margin-top: 3px; }
.seg { display: flex; padding: 3px; background: #f1f3f6; border-radius: 10px; }
.seg button { padding: 4px 12px; font-size: 12px; color: #6b7383; border-radius: 8px; }
.seg button.on { font-weight: 700; color: var(--c-ink); background: #fff; }
.days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; margin-top: 12px; }
.day { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 0; color: var(--c-blue-deep); background: var(--c-blue-soft); border-radius: 12px; }
.day b { font-size: 16px; }
.day span, .day small { font-size: 11px; }
.day.rest { color: #9aa1ad; background: #f1f3f6; }
.note { margin: 10px 0 0; }
.empty { padding: 30px 0; text-align: center; }
</style>
