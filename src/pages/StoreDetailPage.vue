<script setup>
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { coaches, services, stores } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const s = computed(() => stores.find((x) => x.id === Number(route.query.id)) || stores[0])
const facilities = ['体态评估室', '儿童体适能区', '筋膜放松区', '更衣淋浴', '免费停车 2h', '家长休息区']
</script>

<template>
  <AppScreen :title="s.name" immersive>
    <div class="cover"><img :src="s.img" :alt="`${s.name}环境`" /></div>

    <div class="body pad stack">
      <section class="card card-pad info">
        <div class="between">
          <h1>{{ s.name }}</h1>
          <span class="tag" :class="s.open ? 'tag-blue' : 'tag-gray'">{{ s.open ? '营业中' : '休息中' }}</span>
        </div>
        <div class="row t-13">
          <span class="stars"><Icon v-for="n in 5" :key="n" name="star" :size="12" /></span>
          <b class="num">{{ s.rating }}</b>
          <span class="muted">· 1,286 条评价</span>
        </div>
        <div class="cells">
          <div class="cell"><Icon name="clock" :size="16" class="t-blue" /><span class="grow">营业时间 <b class="num">{{ s.hours }}</b></span></div>
          <div class="cell">
            <Icon name="pin" :size="16" class="t-blue" />
            <span class="grow t-13">{{ s.addr }}<br /><span class="muted t-12">距您 {{ s.dist }}</span></span>
            <button class="round" aria-label="导航" @click="nav.toast('打开地图导航')"><Icon name="nav" :size="16" /></button>
            <button class="round" aria-label="电话" @click="nav.toast('正在拨打门店电话')"><Icon name="phone" :size="16" /></button>
          </div>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">门店设施</h2>
        <div class="facs">
          <span v-for="f in facilities" :key="f"><Icon name="check" :size="12" :stroke="2.6" />{{ f }}</span>
        </div>
      </section>

      <section class="card card-pad sec">
        <div class="sec-head">
          <h2 class="sec-title">驻店康复师</h2>
          <span class="t-12 muted">{{ coaches.length }} 位</span>
        </div>
        <div class="coaches">
          <button v-for="c in coaches" :key="c.id" class="co" @click="nav.go('coach', { id: c.id })">
            <span class="avatar-round"><img :src="c.img" :alt="c.name" /></span>
            <span class="grow">
              <b class="t-13">{{ c.name }}</b>
              <span class="t-12 muted" style="display: block">{{ c.title }}</span>
            </span>
          </button>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-title">门店服务</h2>
        <ServiceCard v-for="x in services.slice(0, 3)" :key="x.id" :s="x" />
      </section>
    </div>

    <template #footer>
      <button class="btn btn-line" @click="nav.toast('已设为常用门店')">设为常用</button>
      <button class="btn btn-primary grow" @click="nav.go('booking')">预约到店</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.cover { height: 260px; overflow: hidden; }
.cover img { width: 100%; height: 100%; object-fit: cover; }
.body { position: relative; margin-top: -40px; }
.info { display: flex; flex-direction: column; gap: 8px; padding-bottom: 4px; }
.info h1 { margin: 0; font-size: 20px; font-weight: 800; }
.info .cells { margin: 4px -16px 0; }
.info .cell { align-items: flex-start; }
.round { display: grid; place-items: center; flex: none; width: 34px; height: 34px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 50%; }
.facs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 6px; }
.facs span { display: flex; align-items: center; gap: 4px; font-size: 12px; color: #4a5262; }
.facs svg { flex: none; padding: 2px; color: #fff; background: var(--c-primary); border-radius: 50%; }
.coaches { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.co { display: flex; align-items: center; gap: 10px; padding: 8px; text-align: left; background: #f6f8fb; border-radius: 14px; }
.co .avatar-round { width: 40px; height: 40px; }
</style>
