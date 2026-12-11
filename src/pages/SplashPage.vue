<script setup>
import { inject, onBeforeUnmount, onMounted, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const count = ref(3)
let timer
onMounted(() => {
  timer = setInterval(() => {
    count.value--
    if (count.value <= 0) {
      clearInterval(timer)
      nav.go('role')
    }
  }, 1000)
})
onBeforeUnmount(() => clearInterval(timer))

const pillars = ['运动脑科学', '运动康复', '运动营养']
</script>

<template>
  <AppScreen hide-bar bg="white">
    <div class="splash">
      <img src="/assets/hero-leap.png" alt="" class="splash-bg" />
      <div class="splash-veil" aria-hidden="true"></div>

      <button class="skip" @click="nav.go('role')">
        <template v-if="count > 0"><b class="num">{{ count }}</b>s 跳过</template>
        <template v-else>立即进入</template>
      </button>

      <div class="brand fade-up">
        <span class="logo">
          <img src="/assets/icons/icon-rehab-white.png" alt="" />
        </span>
        <h1 class="brand-name">了凡乐享</h1>
        <p class="brand-en num">LEFAN · SPORTS REHAB</p>
      </div>

      <div class="slogan fade-up" style="--d: 180ms">
        <h2>专业运动康复<br />科学守护成长</h2>
        <ul class="pillars">
          <li v-for="p in pillars" :key="p">{{ p }}</li>
        </ul>
      </div>

      <div class="mascot fade-up" style="--d: 320ms">
        <img src="/assets/ip-xiaofan.png" alt="品牌形象小凡" />
        <p class="bubble">Hi，我是小凡，陪你一起动起来</p>
      </div>
    </div>
  </AppScreen>
</template>

<style scoped>
.splash {
  position: relative;
  height: 812px;
  overflow: hidden;
  background: linear-gradient(180deg, #eaf2fc 0%, #f6f9fd 55%, #fff 100%);
}
.splash-bg {
  position: absolute;
  right: -110px;
  top: 250px;
  width: 460px;
  height: 460px;
  object-fit: cover;
  -webkit-mask-image: radial-gradient(closest-side, #000 55%, transparent 100%);
  mask-image: radial-gradient(closest-side, #000 55%, transparent 100%);
  opacity: 0.9;
}
.splash-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #f3f7fd 0%, rgba(243, 247, 253, 0.85) 34%, rgba(243, 247, 253, 0) 70%);
}
.skip {
  position: absolute;
  top: 58px;
  right: 16px;
  z-index: 2;
  height: 30px;
  padding: 0 14px;
  font-size: 12px;
  color: #4a5262;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(15, 63, 122, 0.1);
}
.skip b { margin-right: 1px; color: var(--c-primary-deep); }
.brand {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 120px 28px 0;
}
.logo {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 10px;
  border-radius: 18px;
  background: linear-gradient(150deg, #ffa043, var(--c-primary) 55%, var(--c-primary-deep));
  box-shadow: 0 0 0 5px rgba(255, 160, 67, 0.16), 0 12px 24px -8px rgba(253, 120, 20, 0.6);
}
.logo img { width: 30px; height: 30px; }
.brand-name { margin: 0; font-size: 30px; font-weight: 800; letter-spacing: 0.08em; color: var(--c-blue-deep); }
.brand-en { margin: 0; font-size: 11px; font-weight: 600; letter-spacing: 0.22em; color: var(--c-blue); }
.slogan { position: relative; padding: 34px 28px 0; }
.slogan h2 { margin: 0; font-size: 22px; font-weight: 700; line-height: 1.5; color: var(--c-ink); }
.pillars { display: flex; gap: 8px; margin: 16px 0 0; padding: 0; list-style: none; }
.pillars li {
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--c-blue);
  background: rgba(255, 255, 255, 0.85);
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px rgba(24, 94, 175, 0.18);
}
.mascot {
  position: absolute;
  left: 22px;
  bottom: 70px;
  display: flex;
  align-items: flex-end;
  gap: 8px;
}
.mascot img { width: 86px; height: auto; filter: drop-shadow(0 8px 14px rgba(15, 63, 122, 0.2)); }
.bubble {
  margin: 0 0 30px;
  padding: 8px 12px;
  font-size: 12px;
  color: var(--c-ink);
  background: #fff;
  border-radius: 14px 14px 14px 4px;
  box-shadow: 0 8px 20px -8px rgba(24, 94, 175, 0.3);
}
</style>
