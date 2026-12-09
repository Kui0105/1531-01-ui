<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')

const roles = [
  {
    key: 'user',
    title: '我是用户',
    sub: '家长 / 运动爱好者',
    desc: '预约评估、康复训练与成长档案',
    icon: 'user',
    img: '/assets/service-brain.png',
    tags: ['体态筛查', '损伤评估', '训练计划'],
    cta: '以用户身份继续',
    target: 'login',
  },
  {
    key: 'staff',
    title: '我是员工',
    sub: '康复师 / 店长',
    desc: '预约接待、排班、客户管理与绩效',
    icon: 'shield',
    img: '/assets/coach-lin.png',
    tags: ['预约接待', '排班管理', '绩效看板'],
    cta: '进入员工工作台',
    target: 'employee',
    auth: true,
  },
]

const picked = ref('user')
const pickedRole = computed(() => roles.find((r) => r.key === picked.value))

function next() {
  const r = pickedRole.value
  r.key === 'staff' ? nav.replace(r.target) : nav.go(r.target)
}
</script>

<template>
  <AppScreen :back="false" bg="soft">
    <div class="pad role">
      <header class="head fade-up">
        <p class="step num">STEP 1 / 2</p>
        <h1>请选择您的身份</h1>
        <p class="muted t-14">不同身份将进入对应的服务与工作界面</p>
      </header>

      <div class="cards" role="radiogroup" aria-label="身份">
        <button
          v-for="(r, i) in roles"
          :key="r.key"
          class="card-role fade-up"
          :class="{ on: picked === r.key }"
          :style="{ '--d': `${120 + i * 100}ms` }"
          role="radio"
          :aria-checked="picked === r.key"
          @click="picked = r.key"
        >
          <span class="media">
            <img :src="r.img" alt="" />
            <span v-if="r.auth" class="auth"><Icon name="shield" :size="12" :stroke="2.4" />需员工认证</span>
            <span class="check" :class="{ on: picked === r.key }"><Icon name="check" :size="14" :stroke="2.6" /></span>
          </span>
          <span class="body">
            <span class="ico"><Icon :name="r.icon" :size="20" /></span>
            <span class="title-row">
              <b>{{ r.title }}</b>
              <span class="sub">{{ r.sub }}</span>
            </span>
            <span class="muted t-13">{{ r.desc }}</span>
            <span class="tags">
              <span v-for="t in r.tags" :key="t" class="tag">{{ t }}</span>
            </span>
          </span>
        </button>
      </div>

      <p class="tip t-12 muted">
        <Icon name="info" :size="14" />
        身份可在「我的 - 设置」中随时切换
      </p>
    </div>

    <template #footer>
      <button class="btn btn-primary btn-block" @click="next">{{ pickedRole.cta }}</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.role { display: flex; flex-direction: column; gap: 22px; padding-top: 20px; }
.head { display: flex; flex-direction: column; gap: 6px; }
.step { margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.16em; color: var(--c-primary-deep); }
.head h1 { margin: 0; font-size: 26px; font-weight: 800; color: var(--c-blue-deep); }
.head p { margin: 0; }

.cards { display: flex; flex-direction: column; gap: 14px; }
.card-role {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: left;
  background: #fff;
  border-radius: 22px;
  box-shadow: 0 10px 26px -16px rgba(24, 94, 175, 0.32), inset 0 0 0 2px transparent;
  transition: box-shadow 0.25s var(--ease), transform 0.25s var(--ease);
}
.card-role.on { box-shadow: 0 18px 32px -16px rgba(234, 111, 11, 0.5), inset 0 0 0 2px var(--c-primary); }
.card-role:active { transform: scale(0.985); }
.card-role:focus-visible { outline: 2px solid var(--c-blue); outline-offset: 2px; }

.media { position: relative; display: block; height: 108px; overflow: hidden; }
.media img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; transition: transform 0.4s var(--ease); }
.card-role.on .media img { transform: scale(1.05); }
.media .check { position: absolute; top: 12px; right: 12px; }
.auth {
  position: absolute;
  top: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--c-blue);
  background: rgba(255, 255, 255, 0.92);
  border-radius: 999px;
}

.body { position: relative; display: flex; flex-direction: column; gap: 4px; padding: 26px 16px 16px; }
.ico {
  position: absolute;
  top: -22px;
  left: 16px;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  color: #fff;
  border: 3px solid #fff;
  border-radius: 14px;
  background: linear-gradient(150deg, #4a8fd8, var(--c-blue) 60%, var(--c-blue-deep));
  transition: background 0.25s var(--ease);
}
.card-role.on .ico { background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep)); }
.title-row { display: flex; align-items: baseline; gap: 8px; }
.title-row b { font-size: 18px; }
.sub { font-size: 12px; color: var(--c-blue); font-weight: 600; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.tag {
  padding: 2px 8px;
  font-size: 11px;
  color: var(--c-primary-deep);
  background: rgba(234, 111, 11, 0.08);
  border-radius: 6px;
}

.tip { display: flex; align-items: center; justify-content: center; gap: 4px; margin: 0; }
</style>
