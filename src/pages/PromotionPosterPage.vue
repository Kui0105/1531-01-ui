<script setup>
import { inject } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
</script>

<template>
  <AppScreen title="推广名片">
    <template #footer>
      <button class="btn btn-line grow" @click="nav.toast('已打开微信分享')"><Icon name="wechat" :size="16" />分享好友</button>
      <button class="btn btn-primary grow" @click="nav.toast('海报已保存到相册')">保存海报</button>
    </template>
    <div class="pad">
      <section class="poster">
        <img src="/assets/banner-hero.png" alt="乐凡乐享运动康复" class="cover" />
        <div class="body">
          <div class="who">
            <img src="/assets/ip-xiaofan.png" alt="" class="avatar" />
            <span><b class="t-15">林间微光</b><span class="t-12 muted block">邀请你一起科学运动、健康成长</span></span>
          </div>
          <div class="between qr-row">
            <span>
              <b class="t-14">乐凡乐享 · 运动康复</b>
              <span class="t-12 muted block">长按识别小程序码，注册即领新人礼</span>
              <span class="code num">邀请码 LF1008</span>
            </span>
            <img src="/assets/qr-code.png" alt="推广小程序码" class="qr" />
          </div>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.poster { overflow: hidden; border-radius: 22px; background: #fff; box-shadow: 0 16px 36px rgba(20, 38, 70, 0.12); }
.cover { display: block; width: 100%; height: 220px; object-fit: cover; }
.body { display: flex; flex-direction: column; gap: 16px; padding: 18px; }
.who { display: flex; align-items: center; gap: 10px; }
.avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; background: var(--c-blue-soft); }
.block { display: block; margin-top: 2px; }
.qr-row { padding-top: 14px; box-shadow: inset 0 1px 0 var(--c-line); }
.qr { width: 88px; height: 88px; border-radius: 12px; }
.code { display: inline-block; margin-top: 8px; padding: 3px 8px; font-size: 12px; font-weight: 700; color: var(--c-primary-deep); border-radius: 8px; background: #fff3e6; }
</style>
