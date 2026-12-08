<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const gender = ref('男')
const sports = ['篮球', '足球', '跑步', '游泳', '跳绳', '羽毛球', '舞蹈', '武术']
const picked = ref(['篮球', '跳绳'])
const concerns = ['注意力不集中', '动作不协调', '反应偏慢', '容易疲劳', '挑食偏食', '运动后疼痛']
const concern = ref(['注意力不集中'])
const freq = ref(3)

const toggle = (list, v) => {
  const i = list.value.indexOf(v)
  i >= 0 ? list.value.splice(i, 1) : list.value.push(v)
}
</script>

<template>
  <AppScreen title="评估资料表">
    <div class="pad stack">
      <div class="progress card">
        <div class="between t-13">
          <b>完善资料，评估更精准</b>
          <span class="num t-blue">2 / 3</span>
        </div>
        <div class="bar"><i style="width: 66%"></i></div>
        <div class="steps t-12">
          <span class="done">基本信息</span>
          <span class="done">运动习惯</span>
          <span>健康关注</span>
        </div>
      </div>

      <section class="card card-pad stack">
        <h2 class="sec-title">基本信息</h2>
        <div class="field">
          <label class="field-label" for="f-name">孩子姓名<em>*</em></label>
          <input id="f-name" class="input" value="王小乐" />
        </div>
        <div class="two">
          <div class="field">
            <span class="field-label">性别<em>*</em></span>
            <div class="seg2" role="radiogroup">
              <button v-for="g in ['男', '女']" :key="g" :class="{ on: gender === g }" role="radio" :aria-checked="gender === g" @click="gender = g">{{ g }}</button>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="f-age">年龄<em>*</em></label>
            <input id="f-age" class="input num" value="10 岁" />
          </div>
        </div>
        <div class="two">
          <div class="field">
            <label class="field-label" for="f-h">身高</label>
            <input id="f-h" class="input num" value="142 cm" />
          </div>
          <div class="field">
            <label class="field-label" for="f-w">体重</label>
            <input id="f-w" class="input num" value="35 kg" />
          </div>
        </div>
      </section>

      <section class="card card-pad stack">
        <h2 class="sec-title">运动习惯</h2>
        <div class="field">
          <span class="field-label">常参与的运动（可多选）</span>
          <div class="wrap">
            <button v-for="s in sports" :key="s" class="chip" :class="{ 'on-blue': picked.includes(s) }" :aria-pressed="picked.includes(s)" @click="toggle(picked, s)">{{ s }}</button>
          </div>
        </div>
        <div class="field">
          <span class="between">
            <span class="field-label">每周运动次数</span>
            <b class="num t-orange">{{ freq }} 次</b>
          </span>
          <input v-model.number="freq" type="range" min="0" max="7" class="range" aria-label="每周运动次数" :style="{ '--p': `${(freq / 7) * 100}%` }" />
          <span class="between t-12 muted num"><span>0</span><span>7</span></span>
        </div>
      </section>

      <section class="card card-pad stack">
        <h2 class="sec-title">家长关注</h2>
        <div class="wrap">
          <button v-for="c in concerns" :key="c" class="chip" :class="{ on: concern.includes(c) }" :aria-pressed="concern.includes(c)" @click="toggle(concern, c)">{{ c }}</button>
        </div>
        <textarea class="input" placeholder="补充说明孩子的情况，如既往伤病、过敏史等" aria-label="补充说明"></textarea>
      </section>

      <p class="t-12 muted privacy"><Icon name="lock" :size="14" />资料仅用于本次评估，平台严格加密保护</p>
    </div>

    <template #footer>
      <button class="btn btn-line" @click="nav.toast('已保存草稿')">保存草稿</button>
      <button class="btn btn-primary grow" @click="nav.go('assessmentReport')">提交资料</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.progress { display: flex; flex-direction: column; gap: 10px; padding: 14px 16px; background: linear-gradient(110deg, #e8f0fa, #fff 75%); }
.bar { height: 6px; overflow: hidden; background: #e1e7ef; border-radius: 3px; }
.bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--c-blue), #4a8fdc); border-radius: 3px; }
.steps { display: flex; justify-content: space-between; color: #a0a7b3; }
.steps .done { font-weight: 600; color: var(--c-blue); }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.seg2 { display: flex; gap: 4px; padding: 4px; height: 44px; background: #f5f7fa; border-radius: 12px; }
.seg2 button { flex: 1; font-size: 14px; color: #6b7383; border-radius: 9px; }
.seg2 button.on { font-weight: 700; color: var(--c-blue); background: #fff; box-shadow: 0 2px 6px rgba(15, 63, 122, 0.12); }
.wrap { display: flex; flex-wrap: wrap; gap: 8px; }
.range { width: 100%; height: 6px; appearance: none; background: linear-gradient(90deg, var(--c-primary) var(--p), #e6e9ee var(--p)); border-radius: 3px; outline: 0; }
.range::-webkit-slider-thumb { appearance: none; width: 22px; height: 22px; background: #fff; border: 5px solid var(--c-primary); border-radius: 50%; box-shadow: 0 4px 10px rgba(234, 111, 11, 0.4); }
.privacy { display: flex; align-items: center; justify-content: center; gap: 4px; margin: 0; }
</style>
