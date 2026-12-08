<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { coaches, services } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const s = computed(() => services.find((x) => x.id === Number(route.query.id)) || services[0])
const fav = ref(false)

const flow = [
  { t: '在线预约', d: '选择门店与时间' },
  { t: '填写资料', d: '评估资料表' },
  { t: '到店评估', d: '康复师一对一' },
  { t: '获取报告', d: '方案与跟进' },
]
const includes = ['专业问诊与病史采集', '体态 / 动作功能筛查', '多维度量化测评', '电子评估报告 + 康复方案', '7 天康复师在线答疑']
</script>

<template>
  <AppScreen :title="s.name" immersive>
    <div class="cover">
      <img :src="s.img" :alt="s.name" />
    </div>

    <div class="body pad stack">
      <section class="card card-pad head">
        <div class="between">
          <span class="price big"><small>¥</small>{{ s.price }}<span class="price-del">¥{{ s.old }}</span></span>
          <span class="t-12 muted">已约 {{ s.sold }}</span>
        </div>
        <h1>{{ s.name }}</h1>
        <p class="t-13 muted">{{ s.desc }}</p>
        <div class="row">
          <span class="tag tag-blue">{{ s.cat }}</span>
          <span class="tag tag-gray"><Icon name="clock" :size="11" />{{ s.time }}</span>
          <span class="tag tag-gray">需提前 1 天预约</span>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">服务流程</h2>
        <ol class="flow">
          <li v-for="(f, i) in flow" :key="f.t">
            <span class="flow-n num">{{ i + 1 }}</span>
            <b>{{ f.t }}</b>
            <span class="t-12 muted">{{ f.d }}</span>
          </li>
        </ol>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">服务包含</h2>
        <ul class="inc">
          <li v-for="t in includes" :key="t"><Icon name="check" :size="14" :stroke="2.4" />{{ t }}</li>
        </ul>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title">可约康复师</h2>
          <button class="sec-more" @click="nav.go('coach')">全部<Icon name="right" :size="12" /></button>
        </div>
        <div class="coaches">
          <button v-for="c in coaches" :key="c.id" class="co" @click="nav.go('coach', { id: c.id })">
            <span class="avatar-round"><img :src="c.img" :alt="c.name" /></span>
            <b class="t-13">{{ c.name }}</b>
            <span class="t-12 muted">{{ c.title }}</span>
          </button>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">预约须知</h2>
        <p class="t-13 muted notice">请穿着宽松运动服到店；青少年评估需监护人陪同。可在服务开始前 24 小时免费改约或取消，超时将收取 20% 服务费。</p>
      </section>
    </div>

    <template #footer>
      <button class="ico-btn" @click="nav.go('messages')"><Icon name="headset" :size="20" /><span>客服</span></button>
      <button class="ico-btn" :class="{ on: fav }" @click="fav = !fav"><Icon name="heart" :size="20" /><span>{{ fav ? '已收藏' : '收藏' }}</span></button>
      <button class="btn btn-primary grow" @click="nav.go('booking', { id: s.id })">立即预约</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.cover { height: 300px; overflow: hidden; }
.cover img { width: 100%; height: 100%; object-fit: cover; }
.body { position: relative; margin-top: -36px; }
.head { display: flex; flex-direction: column; gap: 8px; }
.head h1 { margin: 2px 0 0; font-size: 19px; font-weight: 800; }
.head p { margin: 0; }
.price.big { font-size: 26px; }
.price.big small { font-size: 15px; }
.flow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; margin: 0; padding: 0; list-style: none; }
.flow li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; font-size: 13px; }
.flow li:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 14px;
  left: calc(50% + 18px);
  right: calc(-50% + 18px);
  border-top: 1.5px dashed #f6c08f;
}
.flow-n {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  font-weight: 700;
  color: #fff;
  border-radius: 50%;
  background: linear-gradient(150deg, #ffa043, var(--c-primary-deep));
}
.inc { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.inc li { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.inc li svg { flex: none; padding: 2px; color: #fff; background: var(--c-blue); border-radius: 50%; }
.coaches { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.co { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; background: #f6f8fb; border-radius: 16px; }
.co .avatar-round { width: 56px; height: 56px; margin-bottom: 4px; }
.notice { margin: 0; line-height: 1.7; }
.ico-btn { display: flex; flex-direction: column; align-items: center; gap: 2px; width: 44px; font-size: 11px; color: #4a5262; }
.ico-btn.on { color: var(--c-primary-deep); }
</style>
