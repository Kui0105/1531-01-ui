<script setup>
import { computed, inject, nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { answersFor, bmiOf, buildSteps, noneList, saveAssess } from '../injuryAssessment.js'

const nav = inject('nav')
const route = useRoute()
const order = route.query.order || ''
const ans = answersFor(order)
watch(ans, saveAssess, { deep: true })

const steps = computed(() => buildSteps(ans))
const idx = ref(0)
const cur = computed(() => steps.value[idx.value])
const isLast = computed(() => idx.value === steps.value.length - 1)
const top = ref(null)
const tabs = ref(null)

const visible = (items) => items.filter((it) => !it.when || it.when())
const arr = (k) => (Array.isArray(ans[k]) ? ans[k] : [])

function pick(k, v) {
  ans[k] = ans[k] === v ? undefined : v
}

function toggleChip(it, v) {
  const nones = it.none ? noneList(it.none) : []
  let list = [...arr(it.k)]
  if (list.includes(v)) list = list.filter((x) => x !== v)
  else if (nones.includes(v)) list = [v]
  else {
    list = list.filter((x) => !nones.includes(x))
    if (it.max && list.length >= it.max) return nav.toast(`最多选 ${it.max} 个`)
    list.push(v)
  }
  ans[it.k] = list
}

function goStep(i) {
  idx.value = i
  nextTick(() => {
    top.value?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    tabs.value?.querySelector('.on')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  })
}

function next() {
  if (!isLast.value) return goStep(idx.value + 1)
  nav.go('assessmentReport', order ? { order } : {})
}
</script>

<template>
  <AppScreen title="填写评估资料">
    <div ref="top" class="pad stack">
      <section class="card prog">
        <div class="between">
          <span class="t-12 muted">运动损伤评估 · 第 <b class="num t-blue">{{ idx + 1 }}</b> / {{ steps.length }} 步</span>
          <span class="t-12 muted">自动保存草稿</span>
        </div>
        <div class="bar"><i :style="{ width: `${((idx + 1) / steps.length) * 100}%` }"></i></div>
        <div ref="tabs" class="tabs" role="tablist" aria-label="评估步骤">
          <button
            v-for="(s, i) in steps"
            :key="s.code"
            role="tab"
            :aria-selected="i === idx"
            :class="{ on: i === idx, done: i < idx }"
            @click="goStep(i)"
          >
            <span class="code num">{{ s.code }}</span>{{ s.title }}
          </button>
        </div>
      </section>

      <header class="step-head">
        <h2><span class="code-lg num">{{ cur.code }}</span>{{ cur.title }}</h2>
        <p class="t-12 muted">{{ cur.desc }}</p>
      </header>

      <template v-for="(blk, bi) in cur.blocks" :key="`${cur.code}-${bi}`">
        <h3 v-if="blk.type === 'sub'" class="sub">{{ blk.t }}</h3>

        <p v-else-if="blk.type === 'note'" class="note t-12">{{ blk.t }}</p>

        <section v-else-if="blk.type === 'fields'" class="card card-pad fields">
          <template v-for="f in blk.items" :key="f.k">
            <label class="field">
              <span class="field-label">{{ f.t }}</span>
              <input v-model="ans[f.k]" class="input" :type="f.inputType || 'text'" :inputmode="f.inputType === 'number' ? 'decimal' : undefined" :placeholder="f.ph" />
            </label>
            <div v-if="f.bmiAfter" class="field">
              <span class="field-label">BMI（自动计算）</span>
              <span class="input bmi num">{{ bmiOf(ans) || '填写身高体重后自动计算' }}</span>
            </div>
          </template>
        </section>

        <section v-else-if="blk.type === 'pair'" class="card card-pad">
          <span class="field-label">{{ blk.t }}</span>
          <div class="pair">
            <label v-for="f in blk.items" :key="f.k" class="field">
              <span class="t-12 muted">{{ f.t }}</span>
              <input v-model="ans[f.k]" class="input num" inputmode="decimal" :placeholder="f.ph" />
            </label>
          </div>
        </section>

        <section v-else-if="blk.type === 'grid'" class="card card-pad">
          <span class="field-label">{{ blk.t }}</span>
          <div class="matrix">
            <div v-for="row in blk.rows" :key="row.k" class="m-row">
              <span class="m-k t-13">{{ row.t }}</span>
              <div class="seg" role="radiogroup" :aria-label="row.t">
                <button
                  v-for="c in blk.cols"
                  :key="c"
                  role="radio"
                  :aria-checked="ans[`${blk.key}_${row.k}`] === c"
                  :class="{ on: ans[`${blk.key}_${row.k}`] === c, bad: c === blk.bad }"
                  @click="pick(`${blk.key}_${row.k}`, c)"
                >{{ c }}</button>
              </div>
            </div>
          </div>
        </section>

        <section v-else-if="blk.type === 'list'" class="card card-pad matrix">
          <div v-for="row in blk.rows" :key="row.k" class="m-row col">
            <span class="t-13"><b>{{ row.t }}</b><span v-if="row.clue" class="t-12 muted clue">{{ row.clue }}</span></span>
            <div class="seg" role="radiogroup" :aria-label="row.t">
              <button
                v-for="c in blk.cols"
                :key="c"
                role="radio"
                :aria-checked="ans[row.k] === c"
                :class="{ on: ans[row.k] === c }"
                @click="pick(row.k, c)"
              >{{ c }}</button>
            </div>
          </div>
        </section>

        <section v-else-if="blk.type === 'q'" class="card card-pad qs">
          <div v-for="it in visible(blk.items)" :key="it.k" class="q">
            <span class="field-label">{{ it.t }}</span>
            <p v-if="it.hint" class="t-12 hint" :class="{ warn: it.warn }">{{ it.hint }}</p>

            <div v-if="it.type === 'choice'" class="opts" :class="{ one: it.cols === 1 }" role="radiogroup" :aria-label="it.t">
              <button
                v-for="o in it.opts"
                :key="o"
                class="chip"
                role="radio"
                :aria-checked="ans[it.k] === o"
                :class="{ 'on-blue': ans[it.k] === o }"
                @click="pick(it.k, o)"
              >{{ o }}</button>
            </div>

            <div v-else-if="it.type === 'chips'" class="opts">
              <button
                v-for="o in it.opts"
                :key="o"
                class="chip"
                :aria-pressed="arr(it.k).includes(o)"
                :class="{ on: arr(it.k).includes(o) && !noneList(it.none || []).includes(o), 'on-blue': arr(it.k).includes(o) && noneList(it.none || []).includes(o) }"
                @click="toggleChip(it, o)"
              >
                <span v-if="it.ordered && arr(it.k).includes(o)" class="ord num">{{ arr(it.k).indexOf(o) + 1 }}</span>{{ o }}
              </button>
            </div>

            <div v-else-if="it.type === 'scale'" class="scale">
              <div class="scale-row" role="radiogroup" :aria-label="it.t">
                <button
                  v-for="n in it.max + 1"
                  :key="n"
                  class="num"
                  role="radio"
                  :aria-checked="ans[it.k] === n - 1"
                  :class="{ on: ans[it.k] === n - 1, hot: n - 1 >= 6 }"
                  @click="pick(it.k, n - 1)"
                >{{ n - 1 }}</button>
              </div>
              <div class="between t-12 muted"><span>{{ it.left }}</span><span>{{ it.right }}</span></div>
            </div>

            <textarea v-else-if="it.type === 'textarea'" v-model="ans[it.k]" class="input area" :maxlength="it.max" :placeholder="it.ph" :aria-label="it.t"></textarea>

            <input v-else v-model="ans[it.k]" class="input" :placeholder="it.ph" :aria-label="it.t" />
          </div>
        </section>
      </template>
    </div>

    <template #footer>
      <button class="btn btn-line" :disabled="idx === 0" @click="goStep(idx - 1)">上一步</button>
      <button class="btn btn-primary grow" @click="next">{{ isLast ? '生成评估报告' : `下一步 · ${steps[idx + 1].title}` }}</button>
    </template>
  </AppScreen>
</template>

<style scoped>
.prog { display: flex; flex-direction: column; gap: 10px; padding: 14px 14px 12px; }
.bar { height: 6px; overflow: hidden; background: #e1e7ef; border-radius: 3px; }
.bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--c-blue), #4a8fdc); border-radius: 3px; transition: width 0.3s ease; }
.tabs { display: flex; gap: 6px; margin: 0 -14px; padding: 0 14px; overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tabs button { display: flex; flex: none; align-items: center; gap: 5px; height: 30px; padding: 0 10px; font-size: 12px; color: #6b7383; white-space: nowrap; background: #f4f6f9; border-radius: 15px; transition: all 0.2s; }
.tabs button.done { color: var(--c-blue); background: var(--c-blue-soft); }
.tabs button.on { font-weight: 700; color: #fff; background: var(--c-blue); }
.code { font-size: 11px; font-weight: 700; opacity: 0.8; }
.step-head h2 { display: flex; align-items: center; gap: 8px; margin: 4px 0 4px; font-size: 18px; font-weight: 800; color: var(--c-ink); }
.step-head p { margin: 0; line-height: 1.6; }
.code-lg { display: grid; place-items: center; min-width: 28px; height: 28px; padding: 0 6px; font-size: 13px; color: var(--c-primary-deep); background: var(--c-primary-soft); border-radius: 8px; }
.sub { margin: 6px 0 -2px; font-size: 14px; font-weight: 700; color: var(--c-blue-deep); }
.note { margin: 0; padding: 10px 12px; line-height: 1.6; color: #6b5a3a; background: #fff7ea; border-radius: 12px; }
.fields { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.fields .field:nth-child(5), .fields .field:last-child { grid-column: 1 / -1; }
.field-label { font-size: 13px; }
.bmi { display: flex; align-items: center; color: var(--c-blue); background: var(--c-blue-soft); border-color: transparent; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px; }
.qs { display: flex; flex-direction: column; gap: 18px; }
.q { display: flex; flex-direction: column; gap: 8px; }
.q + .q { padding-top: 16px; box-shadow: inset 0 1px 0 var(--c-line); }
.hint { margin: -2px 0 0; line-height: 1.5; color: #8a93a3; }
.hint.warn { color: #b4453c; }
.opts { display: flex; flex-wrap: wrap; gap: 8px; }
.opts.one { flex-direction: column; align-items: stretch; }
.opts.one .chip { justify-content: flex-start; text-align: left; }
.ord { display: inline-grid; place-items: center; width: 16px; height: 16px; margin-right: 4px; font-size: 10px; color: #fff; background: var(--c-primary); border-radius: 50%; }
.scale { display: flex; flex-direction: column; gap: 6px; }
.scale-row { display: grid; grid-template-columns: repeat(11, 1fr); gap: 3px; }
.scale-row button { height: 32px; font-size: 13px; color: #5d6676; background: #f4f6f9; border-radius: 8px; transition: all 0.15s; }
.scale-row button.on { font-weight: 700; color: #fff; background: var(--c-blue); }
.scale-row button.on.hot { background: var(--c-primary-deep); }
.area { min-height: 84px; resize: none; }
.matrix { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
.card.matrix { margin-top: 0; }
.m-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.m-row.col { flex-direction: column; align-items: stretch; gap: 8px; }
.m-row + .m-row { padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.m-k { flex: 1; min-width: 0; }
.clue { display: block; margin-top: 2px; }
.seg { display: flex; flex: none; gap: 3px; padding: 3px; background: #f4f6f9; border-radius: 10px; }
.m-row.col .seg button { flex: 1; }
.seg button { min-width: 46px; height: 28px; padding: 0 8px; font-size: 12px; color: #6b7383; border-radius: 8px; transition: all 0.15s; }
.seg button.on { font-weight: 700; color: var(--c-blue); background: #fff; box-shadow: 0 2px 6px rgba(15, 63, 122, 0.12); }
.seg button.on.bad { color: var(--c-primary-deep); }
</style>
