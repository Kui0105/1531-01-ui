<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'

const nav = inject('nav')
const tab = ref('待发放')
const coaches = ['林教练', '赵教练', '陈教练']
const list = ref([
  { id: 1, made: '2026-12-09 09:15', amt: 30, min: 199, name: '运动恢复通用满减券', scope: '服务及商城商品', exp: '2026-12-31', user: '小张 · 138****5678', coach: '', issued: false, open: false },
  { id: 2, made: '2026-12-09 10:05', amt: 50, min: 299, name: '新客体验优惠券', scope: '指定服务及商品', exp: '2027-01-31', user: 'Leo · 139****6789', coach: '', issued: false, open: false },
  { id: 3, made: '2026-12-09 11:20', amt: 20, min: 99, name: '商城礼遇满减券', scope: '商城商品', exp: '2026-12-15', user: '王女士 · 136****7890', coach: '', issued: false, open: false },
])
const shown = computed(() => list.value.filter((c) => c.issued === (tab.value === '已发放')))
const pending = computed(() => list.value.filter((c) => !c.issued).length)

function issue(c) {
  if (!c.coach) return nav.toast('请先选择归属康复师')
  c.issued = true
  c.open = false
  nav.toast(`已发放给 ${c.user.split(' ')[0]}，归属${c.coach}`)
}
</script>

<template>
  <AppScreen title="优惠券发放">
    <div class="pad stack">
      <div class="seg" role="tablist" aria-label="发放状态">
        <button v-for="t in ['待发放', '已发放']" :key="t" role="tab" :aria-selected="tab === t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <section class="card card-pad intro">
        <b class="t-14">系统生成后由店长分配本店康复师归属</b> <span class="tag">{{ pending }} 张待发放</span>
        <p class="t-12 muted">发放后优惠券进入用户账户，使用时保留康复师归属，供后续提成核算识别。</p>
      </section>

      <article v-for="c in shown" :key="c.id" class="card cp">
        <div class="cp-top">
          <span class="amt"><small>¥</small><b class="num">{{ c.amt }}</b><span class="t-12">满 ¥{{ c.min }} 可用</span></span>
          <span class="grow">
            <b class="t-14">{{ c.name }}</b>
            <span class="t-12 muted block">{{ c.scope }}</span>
            <span class="t-12 muted block num">有效期至 {{ c.exp }}</span>
          </span>
        </div>
        <div class="cp-foot">
          <span class="between t-12"><span class="muted">领取用户</span><span class="num">{{ c.user }}</span></span>
          <span class="between t-12"><span class="muted">生成时间</span><span class="num">{{ c.made }}</span></span>
          <span v-if="c.issued" class="between t-12"><span class="muted">归属康复师</span><b>{{ c.coach }}</b></span>
          <template v-else>
            <span v-if="c.open" class="pick" role="radiogroup" aria-label="选择归属康复师">
              <button v-for="n in coaches" :key="n" class="chip" role="radio" :aria-checked="c.coach === n" :class="{ 'on-blue': c.coach === n }" @click="c.coach = n">{{ n }}</button>
            </span>
            <button v-if="!c.open" class="btn btn-primary btn-block btn-sm" @click="c.open = true">选择康复师并发放</button>
            <button v-else class="btn btn-primary btn-block btn-sm" :disabled="!c.coach" @click="issue(c)">确认发放</button>
          </template>
        </div>
      </article>
      <p v-if="!shown.length" class="empty t-13 muted">暂无{{ tab }}的优惠券</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.seg { display: flex; padding: 3px; background: #fff; border-radius: 12px; }
.seg button { flex: 1; padding: 8px 0; font-size: 14px; color: #6b7383; border-radius: 10px; }
.seg button.on { font-weight: 700; color: #fff; background: var(--c-primary); }
.intro p { margin: 6px 0 0; line-height: 1.5; }
.cp { overflow: hidden; }
.cp-top { display: flex; align-items: center; gap: 14px; padding: 14px 16px; background: #fff7ef; }
.amt { display: flex; flex-direction: column; align-items: center; min-width: 76px; color: var(--c-primary-deep); }
.amt b { font-size: 30px; line-height: 1.1; }
.amt small { align-self: flex-start; font-size: 12px; }
.block { display: block; margin-top: 3px; }
.cp-foot { display: flex; flex-direction: column; gap: 8px; padding: 12px 16px 14px; }
.pick { display: flex; gap: 6px; }
.empty { padding: 60px 0; text-align: center; }
button:disabled { opacity: 0.5; }
</style>
