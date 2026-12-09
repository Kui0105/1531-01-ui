<script setup>
import { computed, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const members = [
  { n: '晨跑的阿宁', d: '2026-11-03 10:20', img: '/assets/coach-chen.png' },
  { n: '小满', d: '2026-10-28 16:35', img: '/assets/coach-lin.png' },
  { n: '山野行者', d: '2026-10-16 09:18', img: '/assets/coach-zhao.png' },
]
const input = ref('')
const keyword = ref('')
const list = computed(() => members.filter((m) => m.n.includes(keyword.value.trim())))
</script>

<template>
  <AppScreen title="推广团队">
    <div class="pad stack">
      <section class="card card-pad between">
        <span class="t-13 muted">推广人数</span>
        <b class="num t-18">{{ members.length }} 人</b>
      </section>
      <form class="search" @submit.prevent="keyword = input">
        <Icon name="search" :size="16" />
        <input v-model="input" class="kw" placeholder="搜索成员昵称" aria-label="搜索成员昵称" />
        <button class="btn btn-primary btn-sm" type="submit">搜索</button>
      </form>
      <section class="card card-pad sec">
        <div v-for="m in list" :key="m.n" class="row">
          <img :src="m.img" alt="" class="avatar" />
          <span><b class="t-14">{{ m.n }}</b><span class="t-12 muted block num">加入时间 {{ m.d }}</span></span>
        </div>
        <p v-if="!list.length" class="t-13 muted empty">未找到相关成员</p>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.t-18 { font-size: 18px; }
.search { display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 6px 0 14px; color: #8a93a3; border-radius: 22px; background: #fff; }
.kw { flex: 1; min-width: 0; height: 100%; font-size: 14px; border: 0; outline: 0; background: transparent; color: var(--c-ink); }
.row { display: flex; align-items: center; gap: 12px; }
.row + .row { padding-top: 12px; box-shadow: inset 0 1px 0 var(--c-line); }
.avatar { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; }
.block { display: block; margin-top: 2px; }
.empty { padding: 20px 0; text-align: center; }
</style>
