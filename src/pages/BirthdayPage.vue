<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const coupons = ref([
  { id: 1, amt: 50, t: '生日专属服务券', d: '满 ¥200 可用 · 有效期 30 天', got: false },
  { id: 2, amt: 20, t: '生日商城券', d: '满 ¥99 可用 · 有效期 30 天', got: false },
])
function claim(c) {
  c.got = true
  nav.toast(`已领取：${c.t}`)
}
</script>

<template>
  <AppScreen title="生日福利">
    <div class="pad stack">
      <section class="wish">
        <img src="/assets/birthday-cake.png" alt="" class="cake" />
        <span class="t-12 tag">HAPPY BIRTHDAY</span>
        <b class="h">生日快乐，林间微光</b>
        <p class="t-13 txt">愿新的一岁身体轻盈、步履从容。了凡乐享为你准备了生日月专属福利，生日月份内均可领取。</p>
      </section>

      <div class="between">
        <b class="t-16">可领取福利</b>
        <span class="t-12 muted">生日月份可领取</span>
      </div>

      <article v-for="c in coupons" :key="c.id" class="cp">
        <div class="amt">
          <b class="num"><small>¥</small>{{ c.amt }}</b>
          <span class="t-12">优惠券</span>
        </div>
        <div class="info">
          <b class="t-14">{{ c.t }}</b>
          <span class="t-12 muted">{{ c.d }}</span>
        </div>
        <button class="btn btn-sm" :class="c.got ? 'btn-line' : 'btn-primary'" :disabled="c.got" @click="claim(c)">{{ c.got ? '已领取' : '立即领取' }}</button>
      </article>
      <button class="t-12 t-blue more" @click="nav.go('coupons')">领取后可在 我的-优惠券 查看</button>
    </div>
  </AppScreen>
</template>

<style scoped>
.wish { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 22px 20px 20px; overflow: hidden; color: #fff; border-radius: 22px; background: linear-gradient(140deg, #ffa043 0%, var(--c-primary) 45%, var(--c-primary-deep) 100%); box-shadow: 0 18px 32px -18px rgba(232, 108, 20, 0.8); }
.cake { align-self: center; width: 150px; height: 150px; object-fit: contain; border-radius: 50%; background: #fff; box-shadow: 0 10px 24px -12px rgba(0, 0, 0, 0.35); }
.tag { align-self: center; margin-top: 8px; letter-spacing: 3px; opacity: 0.85; }
.h { font-size: 22px; font-weight: 800; text-align: center; }
.txt { margin: 0; line-height: 1.6; text-align: center; opacity: 0.92; text-wrap: pretty; }
.t-16 { font-size: 16px; }
.cp { display: flex; align-items: center; gap: 12px; padding: 14px 14px 14px 0; background: #fff; border-radius: 16px; }
.amt { display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none; width: 88px; color: var(--c-primary-deep); border-right: 1px dashed var(--c-line); }
.amt b { font-size: 28px; line-height: 1.1; }
.amt small { font-size: 14px; }
.info { display: flex; flex: 1; flex-direction: column; gap: 4px; min-width: 0; }
.more { align-self: center; padding: 4px 0; background: none; border: 0; }
</style>
