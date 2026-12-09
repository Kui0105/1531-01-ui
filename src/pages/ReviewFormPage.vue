<script setup>
import { inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const route = useRoute()
const name = route.query.name || '膝关节运动康复'
const spec = route.query.spec || '50 分钟 × 1 次'
const score = ref(0)
const content = ref('')
const photos = ref(0)

function submit() {
  if (!score.value) return nav.toast('请为本次服务评分')
  if (content.value.trim().length < 5) return nav.toast('评价内容至少 5 个字')
  nav.toast('评价已提交，感谢反馈')
  setTimeout(() => nav.replace('reviews'), 600)
}
</script>

<template>
  <AppScreen title="评价表单">
    <template #footer><button class="btn btn-primary btn-block" @click="submit">提交评价</button></template>
    <div class="pad stack">
      <section class="card card-pad"><b class="t-14">{{ name }}</b><span class="t-12 muted block">{{ spec }}</span></section>
      <section class="card card-pad stack">
        <div class="field">
          <span class="field-label between">服务评分<span class="t-13 t-orange num">{{ score }} / 10</span></span>
          <div class="scores" role="radiogroup" aria-label="服务评分">
            <button v-for="n in 10" :key="n" role="radio" :aria-checked="score === n" class="sc num" :class="{ on: n <= score }" @click="score = n">{{ n }}</button>
          </div>
        </div>
        <label class="field">
          <span class="field-label">评价内容</span>
          <textarea v-model="content" class="input" maxlength="300" placeholder="说说本次服务的感受，帮助更多家长"></textarea>
        </label>
        <div class="field">
          <span class="field-label">添加图片（选填，最多 3 张）</span>
          <div class="row">
            <span v-for="p in photos" :key="p" class="ph"><Icon name="check" :size="18" /></span>
            <button v-if="photos < 3" class="ph add" aria-label="添加图片" @click="photos++"><Icon name="plus" :size="20" /></button>
          </div>
        </div>
      </section>
    </div>
  </AppScreen>
</template>

<style scoped>
.block { display: block; margin-top: 4px; }
.scores { display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px; }
.sc { height: 32px; font-size: 13px; color: #6b7383; background: #f5f7fa; border-radius: 8px; }
.sc.on { font-weight: 700; color: #fff; background: var(--c-primary); }
.ph { display: grid; place-items: center; width: 72px; height: 72px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 12px; }
.ph.add { color: #9aa1ad; background: #f5f7fa; box-shadow: inset 0 0 0 1px dashed; outline: 1px dashed #c9ced6; outline-offset: -1px; }
</style>
