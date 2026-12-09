<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')

const userRoles = [
  { key: 'parent', title: '我是家长', sub: '儿童脑科学 · 营养评估', icon: 'child', img: '/assets/service-brain.png', tags: ['体态筛查', '成长档案'] },
  { key: 'adult', title: '运动爱好者', sub: '运动损伤 · 康复训练', icon: 'run', img: '/assets/hero-run.png', tags: ['损伤评估', '训练计划'] },
]
const staffRoles = [
  { key: 'staff', title: '门店康复师', sub: '预约接待、排班、客户与绩效', icon: 'activity', img: '/assets/coach-lin.png' },
  { key: 'manager', title: '门店店长', sub: '营收看板、排班调度、优惠券与投诉', icon: 'chart', img: '/assets/coach-chen.png' },
]
const allRoles = [...userRoles, ...staffRoles]

const picked = ref('parent')
const pickedRole = computed(() => allRoles.find((r) => r.key === picked.value))
const isStaff = computed(() => staffRoles.some((r) => r.key === picked.value))

const nextTarget = { staff: 'employee', manager: 'managerWorkbench' }
function next() {
  const target = nextTarget[picked.value]
  target ? nav.replace(target) : nav.go('login')
}
</script>

<template>
  <AppScreen :back="false" bg="soft">
    <div class="pad role">
      <header class="head fade-up">
        <p class="step num">STEP 1 / 2</p>
        <h1>请选择您的身份</h1>
        <p class="muted t-14">我们将为您推荐更合适的评估与康复服务</p>
      </header>

      <div class="groups" role="radiogroup" aria-label="身份">
        <section class="group fade-up" style="--d: 120ms" aria-labelledby="g-user">
          <h2 id="g-user" class="group-title">
            <Icon name="user" :size="14" />
            我是用户
          </h2>
          <div class="user-grid">
            <button
              v-for="r in userRoles"
              :key="r.key"
              class="user-card"
              :class="{ on: picked === r.key }"
              role="radio"
              :aria-checked="picked === r.key"
              @click="picked = r.key"
            >
              <span class="user-img">
                <img :src="r.img" alt="" />
                <span class="check" :class="{ on: picked === r.key }"><Icon name="check" :size="14" :stroke="2.6" /></span>
              </span>
              <span class="user-body">
                <span class="role-ico"><Icon :name="r.icon" :size="18" /></span>
                <b>{{ r.title }}</b>
                <span class="muted t-12">{{ r.sub }}</span>
                <span class="tags">
                  <span v-for="t in r.tags" :key="t" class="tag">{{ t }}</span>
                </span>
              </span>
            </button>
          </div>
        </section>

        <section class="group fade-up" style="--d: 220ms" aria-labelledby="g-staff">
          <h2 id="g-staff" class="group-title">
            <Icon name="shield" :size="14" />
            我是门店员工
            <span class="badge-auth">需员工认证</span>
          </h2>
          <div class="staff-list">
            <button
              v-for="r in staffRoles"
              :key="r.key"
              class="staff-row"
              :class="{ on: picked === r.key }"
              role="radio"
              :aria-checked="picked === r.key"
              @click="picked = r.key"
            >
              <span class="staff-avatar">
                <img :src="r.img" alt="" />
                <span class="staff-ico"><Icon :name="r.icon" :size="12" :stroke="2.4" /></span>
              </span>
              <span class="staff-body">
                <b>{{ r.title }}</b>
                <span class="muted t-12">{{ r.sub }}</span>
              </span>
              <span class="check" :class="{ on: picked === r.key }"><Icon name="check" :size="14" :stroke="2.6" /></span>
            </button>
          </div>
        </section>
      </div>

      <p class="tip t-12 muted">
        <Icon name="info" :size="14" />
        身份可在「我的 - 设置」中随时切换
      </p>
    </div>

    <template #footer>
      <button class="btn btn-primary btn-block" @click="next">
        {{ isStaff ? `进入${pickedRole.title}工作台` : `以「${pickedRole.title.replace('我是', '')}」身份继续` }}
      </button>
    </template>
  </AppScreen>
</template>

<style scoped>
.role { display: flex; flex-direction: column; gap: 22px; padding-top: 20px; }
.head { display: flex; flex-direction: column; gap: 6px; }
.step { margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.16em; color: var(--c-primary-deep); }
.head h1 { margin: 0; font-size: 26px; font-weight: 800; color: var(--c-blue-deep); }
.head p { margin: 0; }

.groups { display: flex; flex-direction: column; gap: 20px; }
.group { display: flex; flex-direction: column; gap: 10px; }
.group-title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--c-blue-deep);
}
.badge-auth {
  margin-left: auto;
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--c-blue);
  background: rgba(24, 94, 175, 0.08);
  border-radius: 999px;
}

.user-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.user-card,
.staff-row {
  text-align: left;
  background: #fff;
  box-shadow: 0 10px 26px -16px rgba(24, 94, 175, 0.32), inset 0 0 0 2px transparent;
  transition: box-shadow 0.25s var(--ease), transform 0.25s var(--ease);
}
.user-card.on,
.staff-row.on { box-shadow: 0 16px 30px -16px rgba(234, 111, 11, 0.5), inset 0 0 0 2px var(--c-primary); }
.user-card:active,
.staff-row:active { transform: scale(0.98); }
.user-card:focus-visible,
.staff-row:focus-visible { outline: 2px solid var(--c-blue); outline-offset: 2px; }

.user-card { display: flex; flex-direction: column; overflow: hidden; border-radius: 20px; }
.user-img { position: relative; display: block; height: 118px; overflow: hidden; }
.user-img img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; transition: transform 0.4s var(--ease); }
.user-card.on .user-img img { transform: scale(1.05); }
.user-img .check { position: absolute; top: 10px; right: 10px; }
.user-body { position: relative; display: flex; flex-direction: column; gap: 3px; padding: 24px 12px 12px; }
.user-body b { font-size: 16px; }
.role-ico {
  position: absolute;
  top: -20px;
  left: 12px;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  color: #fff;
  border: 3px solid #fff;
  border-radius: 12px;
  background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep));
}
.tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
.tag {
  padding: 2px 6px;
  font-size: 11px;
  color: var(--c-primary-deep);
  background: rgba(234, 111, 11, 0.08);
  border-radius: 6px;
}

.staff-list { display: flex; flex-direction: column; gap: 10px; }
.staff-row { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 18px; }
.staff-avatar { position: relative; flex: none; width: 48px; height: 48px; }
.staff-avatar img { width: 100%; height: 100%; object-fit: cover; border-radius: 14px; }
.staff-ico {
  position: absolute;
  right: -4px;
  bottom: -4px;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  color: #fff;
  background: var(--c-blue);
  border: 2px solid #fff;
  border-radius: 7px;
}
.staff-row.on .staff-ico { background: var(--c-primary); }
.staff-body { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
.staff-body b { font-size: 15px; }

.tip { display: flex; align-items: center; justify-content: center; gap: 4px; margin: 0; }
</style>
