<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const tabs = ['全部', '评估结果', '康复纪要', '康复小结']
const tab = ref('全部')
const records = [
  {
    time: '2026-11-03 15:20', name: '膝关节运动康复', type: '康复纪要', title: '第 3 次康复训练纪要',
    text: '本次完成自行车热身 8 分钟、股四头肌等长收缩 3 组、台阶上下训练 3 组及单腿平衡练习。训练中膝关节无明显疼痛，动作控制较上次稳定。居家练习：靠墙静蹲 3 组，每组 30 秒；如出现疼痛及时停止并联系康复师。',
  },
  {
    time: '2026-11-03 10:10', name: '术后评估', type: '评估结果', title: '术后阶段评估结果',
    text: '膝关节术后恢复进展稳定，屈伸活动度较上次改善。步行时轻微不适，股四头肌力量仍需加强。评估结果已生成阶段性康复方案。',
    link: true,
  },
  {
    time: '2026-11-02 16:10', name: '膝关节运动康复', type: '康复小结', title: '阶段康复小结',
    text: '本阶段已完成 4 次到店康复训练。膝关节活动范围、单腿稳定性和步行耐力均有改善，日常步行基本无不适。建议继续按康复方案进行力量和平衡训练，并于两周后复评。',
  },
  {
    time: '2026-10-30 11:30', name: '运动损伤评估', type: '评估结果', title: '首次评估结果',
    text: '右膝屈曲受限，单腿站立稳定性不足，上下楼梯时有牵拉感。建议进行 5 次膝关节运动康复，以活动度恢复与力量训练为主。',
    link: true,
  },
]
const list = computed(() => (tab.value === '全部' ? records : records.filter((r) => r.type === tab.value)))
const tone = { 评估结果: 'blue', 康复纪要: 'orange', 康复小结: 'green' }
</script>

<template>
  <AppScreen title="康复档案">
    <div class="pad stack">
      <section class="card card-pad prof">
        <span class="avatar-round ava"><img src="/assets/ip-xiaofan.png" alt="" /></span>
        <div class="grow">
          <b class="t-16">林间微光</b>
          <p class="t-12 muted">张女士 · 女</p>
        </div>
        <span class="phone"><span class="t-12 muted">手机号码</span><b class="num t-14">138****2888</b></span>
      </section>

      <div class="chips" role="tablist">
        <button v-for="t in tabs" :key="t" class="chip" :class="{ on: tab === t }" role="tab" :aria-selected="tab === t" @click="tab = t">{{ t }}</button>
      </div>

      <article v-for="r in list" :key="r.time" class="card card-pad rec">
        <header class="between">
          <span class="t-12 muted num">{{ r.time }}</span>
          <span class="kind" :class="tone[r.type]">{{ r.type }}</span>
        </header>
        <b class="t-15">{{ r.name }}</b>
        <p class="t-12 muted meta">门店名称 静安运动康复中心 · 康复师姓名 林教练</p>
        <div class="content">
          <b class="t-13">{{ r.title }}</b>
          <p class="t-13">{{ r.text }}</p>
        </div>
        <button v-if="r.link" class="t-13 t-blue more" @click="nav.go('assessmentReport')">查看评估结果及康复方案 ›</button>
      </article>
    </div>
  </AppScreen>
</template>

<style scoped>
.t-16 { font-size: 17px; }
.t-15 { font-size: 15px; }
.prof { display: flex; align-items: center; gap: 12px; }
.prof p { margin: 4px 0 0; }
.ava { width: 52px; height: 52px; background: var(--c-primary-soft); }
.ava img { object-fit: contain; }
.phone { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.chips { flex-wrap: nowrap; }
.rec { display: flex; flex-direction: column; gap: 6px; }
.meta { margin: 0; }
.kind { padding: 2px 8px; font-size: 11px; font-weight: 700; border-radius: 6px; }
.kind.blue { color: var(--c-blue); background: var(--c-blue-soft); }
.kind.orange { color: var(--c-primary-deep); background: var(--c-primary-soft); }
.kind.green { color: #1f8a5b; background: #e6f5ee; }
.content { display: flex; flex-direction: column; gap: 4px; margin-top: 4px; padding: 10px 12px; background: #f6f8fb; border-radius: 12px; }
.content p { margin: 0; line-height: 1.6; color: #4a5263; }
.more { align-self: flex-start; font-weight: 700; }
</style>
