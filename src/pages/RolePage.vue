<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const roles = [
  { key: 'parent', title: '我是家长', sub: '为孩子预约脑科学 / 营养评估', icon: 'child', img: '/assets/service-brain.png' },
  { key: 'adult', title: '我是运动爱好者', sub: '运动损伤评估与康复训练', icon: 'run', img: '/assets/hero-run.png' },
  { key: 'staff', title: '我是门店员工', sub: '康复师工作台：预约、排班、客户与绩效', icon: 'user', img: '/assets/coach-lin.png' },
  { key: 'manager', title: '我是门店店长', sub: '门店经营：营收、排班调度、优惠券与投诉处理', icon: 'user', img: '/assets/coach-lin.png' },
]
const nextTarget = { staff: 'employee', manager: 'managerWorkbench' }
function next() {
  const target = nextTarget[picked.value]
  target ? nav.replace(target) : nav.go('login')
}
const picked = ref('parent')
</script>

<template>
  <AppScreen :back="false" bg="soft">
    <div class="pad stack-lg role">
      <header class="head fade-up">
        <p class="step num">STEP 1 / 2</p>
        <h1>请选择您的身份</h1>
        <p class="muted t-14">我们将为您推荐更合适的评估与康复服务</p>
      </header>

      <div class="stack" role="radiogroup" aria-label="身份">
        <button
          v-for="(r, i) in roles"
          :key="r.key"
          class="role-card fade-up"
          :class="{ on: picked === r.key }"
          :style="{ '--d': `${120 + i * 90}ms` }"
          role="radio"
          :aria-checked="picked === r.key"
          @click="picked = r.key"
        >
          <span class="role-img"><img :src="r.img" alt="" /></span>
          <span class="role-body">
            <span class="role-ico"><Icon :name="r.icon" :size="20" /></span>
            <b>{{ r.title }}</b>
            <span class="muted t-12">{{ r.sub }}</span>
          </span>
          <span class="check" :class="{ on: picked === r.key }"><Icon name="check" :size="14" :stroke="2.6" /></span>
        </button>
      </div>

      <p class="tip t-12 muted">
        <Icon name="info" :size="14" />
        身份可在「我的 - 设置」中随时切换
      </p>
    </div>

    <template #footer>
      <button class="btn btn-primary btn-block" @click="next">下一步</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.role { padding-top: 24px; }
.head { display: flex; flex-direction: column; gap: 6px; }
.step { margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.16em; color: var(--c-primary-deep); }
.head h1 { margin: 0; font-size: 26px; font-weight: 800; color: var(--c-blue-deep); }
.head p { margin: 0; }
.role-card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: left;
  background: #fff;
  border-radius: 22px;
  box-shadow: 0 10px 26px -14px rgba(24, 94, 175, 0.3), inset 0 0 0 2px transparent;
  transition: box-shadow 0.25s var(--ease), transform 0.25s var(--ease);
}
.role-card.on { box-shadow: 0 16px 30px -14px rgba(234, 111, 11, 0.45), inset 0 0 0 2px var(--c-primary); }
.role-card:active { transform: scale(0.98); }
.role-img { display: block; height: 132px; overflow: hidden; }
.role-img img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; }
.role-body { position: relative; display: flex; flex-direction: column; gap: 4px; padding: 26px 16px 16px; }
.role-body b { font-size: 17px; }
.role-ico {
  position: absolute;
  top: -22px;
  left: 16px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: #fff;
  border: 3px solid #fff;
  border-radius: 14px;
  background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep));
}
.role-card .check { position: absolute; right: 14px; bottom: 18px; }
.tip { display: flex; align-items: center; justify-content: center; gap: 4px; margin: 0; }
</style>
