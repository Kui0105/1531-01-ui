<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { serviceDetailHtml, services } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const s = computed(() => services.find((x) => x.id === Number(route.query.id)) || services[0])
const detail = computed(() => serviceDetailHtml(s.value))
const fav = ref(false)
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
          <span class="t-12 muted">已售 {{ s.sold }}</span>
        </div>
        <h1>{{ s.name }}</h1>
        <p class="t-13 muted">{{ s.desc }}</p>
        <div class="row">
          <span class="tag tag-blue">{{ s.cat }}</span>
          <span class="tag tag-gray"><Icon name="clock" :size="11" />{{ s.time }}</span>
          <span class="tag tag-gray">购买后预约</span>
        </div>
      </section>

      <section class="card sec detail">
        <div class="detail-head">
          <h2 class="sec-title">服务详情</h2>
        </div>
        <!-- 富文本内容由管理端编辑上传，渲染前需在服务端做 XSS 过滤 -->
        <article class="rich" v-html="detail" />
      </section>
    </div>

    <template #footer>
      <button class="ico-btn" @click="nav.go('messages')"><Icon name="headset" :size="20" /><span>客服</span></button>
      <button class="ico-btn" :class="{ on: fav }" @click="fav = !fav"><Icon name="heart" :size="20" /><span>{{ fav ? '已收藏' : '收藏' }}</span></button>
      <button class="btn btn-primary grow" @click="nav.go('serviceCheckout', { id: s.id })">立即预约</button>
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
.detail { overflow: hidden; }
.detail-head { padding: 16px 16px 4px; }
.rich { padding: 0 16px 18px; font-size: 14px; line-height: 1.7; color: #3b4352; }
.rich :deep(h3) { margin: 18px 0 8px; font-size: 15px; font-weight: 800; color: var(--c-ink); }
.rich :deep(h3:first-child) { margin-top: 8px; }
.rich :deep(p) { margin: 0 0 10px; }
.rich :deep(img) { display: block; width: 100%; margin: 10px 0; border-radius: 14px; }
.rich :deep(ul) { margin: 0 0 10px; padding-left: 18px; }
.rich :deep(li) { margin-bottom: 4px; }
.rich :deep(strong) { color: var(--c-primary-deep); }
.ico-btn { display: flex; flex-direction: column; align-items: center; gap: 2px; width: 44px; font-size: 11px; color: #4a5262; }
.ico-btn.on { color: var(--c-primary-deep); }
</style>
