<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import Icon from '../components/Icon.vue'
import { coaches, services, stores } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const s = computed(() => services.find((x) => x.id === Number(route.query.id)) || services[1])
const store = computed(() => stores.find((x) => x.id === Number(route.query.store)))
const coach = computed(() => coaches.find((x) => x.id === Number(route.query.coach)))
const isNow = computed(() => route.query.mode === 'now')

const fieldSets = [
  { match: /放松/, items: ['紧张部位', '运动爱好', '运动频率', '运动时长'] },
  { match: /损伤/, items: ['损伤部位', '损伤时间', '检查', '损伤原因'] },
  { match: /术后/, items: ['术后部位', '术后时间', '检查', '处理情况'] },
  { match: /痛/, items: ['疼痛部位', '疼痛时间', '检查', '疼痛原因'] },
]
const options = computed(() => (fieldSets.find((f) => f.match.test(s.value.name)) || fieldSets[0]).items)

const steps = ['填写资料', '提交确认', '等待康复师方案']
const name = ref('')
const picked = ref([])
const note = ref('')
const confirming = ref(false)
const stepAt = computed(() => (confirming.value ? 1 : 0))

function toggle(o) {
  picked.value = picked.value.includes(o) ? picked.value.filter((x) => x !== o) : [...picked.value, o]
}

function submit() {
  if (!name.value.trim()) return nav.toast('请输入姓名')
  if (!picked.value.length) return nav.toast('请选择评估内容')
  confirming.value = true
}

function done() {
  confirming.value = false
  nav.toast('评估资料已提交')
  nav.go('orders')
}
</script>

<template>
  <AppScreen title="评估资料表">
    <div class="pad stack">
      <ol class="steps" aria-label="评估流程">
        <li v-for="(t, i) in steps" :key="t" :class="{ on: i === stepAt, done: i < stepAt }" :aria-current="i === stepAt ? 'step' : undefined">
          <span class="dot num">{{ i + 1 }}</span>
          <span class="lbl">{{ t }}</span>
        </li>
      </ol>

      <section v-if="store || coach" class="card card-pad appt">
        <span class="appt-ic"><Icon name="calendar" :size="18" /></span>
        <div class="appt-tx">
          <b class="t-14">{{ isNow ? '立即评估' : '预约评估' }} · {{ route.query.date }} {{ route.query.time }}</b>
          <span class="t-12 muted">{{ store?.name }}<template v-if="coach"> · {{ coach.name }}</template></span>
        </div>
      </section>

      <h2 class="title">评估资料</h2>

      <section class="card card-pad form">
        <label class="field">
          <span class="field-label">评估项目</span>
          <input class="input locked" :value="s.name" disabled />
        </label>

        <label class="field">
          <span class="field-label">姓名</span>
          <input v-model="name" class="input" maxlength="20" placeholder="请输入姓名" />
        </label>

        <div class="field">
          <span class="field-label">评估内容（可多选）</span>
          <div class="opts">
            <button
              v-for="o in options"
              :key="o"
              type="button"
              class="opt"
              :class="{ on: picked.includes(o) }"
              :aria-pressed="picked.includes(o)"
              @click="toggle(o)"
            >
              <span class="box" aria-hidden="true"><Icon v-if="picked.includes(o)" name="check" :size="12" /></span>{{ o }}
            </button>
          </div>
        </div>

        <label class="field">
          <span class="field-label">补充说明</span>
          <textarea v-model="note" class="input area" maxlength="200" placeholder="请补充当前感受或既往处理"></textarea>
          <span class="count t-12 muted num">{{ note.length }}/200</span>
        </label>

        <small class="tip t-12"><Icon name="shield" :size="14" />资料用于本次评估和后续康复建议。</small>
      </section>
    </div>

    <template #footer>
      <button class="btn btn-primary grow" @click="submit">提交评估资料</button>
    </template>

    <template #overlay>
      <ConfirmDialog
        :open="confirming"
        title="确认提交评估资料"
        message="提交后康复师将根据资料制定康复方案。确认资料填写无误？"
        confirm-text="确认提交"
        @cancel="confirming = false"
        @confirm="done"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.steps { display: flex; margin: 4px 0 0; padding: 14px 12px; list-style: none; background: var(--c-card); border-radius: 16px; box-shadow: 0 6px 18px rgba(15, 63, 122, 0.06); }
.steps li { position: relative; display: flex; flex: 1; flex-direction: column; align-items: center; gap: 6px; }
.steps li + li::before { position: absolute; top: 12px; right: calc(50% + 16px); left: calc(-50% + 16px); height: 2px; background: #e1e7ef; border-radius: 1px; content: ''; }
.steps li.on::before, .steps li.done::before { background: var(--c-primary); }
.dot { display: grid; place-items: center; width: 24px; height: 24px; font-size: 12px; font-weight: 700; color: #8a93a3; background: #eef1f5; border-radius: 50%; transition: all 0.2s; }
.lbl { font-size: 12px; color: #8a93a3; white-space: nowrap; }
.on .dot { color: #fff; background: var(--c-primary); box-shadow: 0 0 0 4px var(--c-primary-soft); }
.on .lbl { font-weight: 700; color: var(--c-ink); }
.done .dot { color: var(--c-primary-deep); background: var(--c-primary-soft); }
.appt { display: flex; align-items: center; gap: 12px; padding: 12px 14px; }
.appt-ic { display: grid; flex: none; place-items: center; width: 36px; height: 36px; color: var(--c-blue); background: var(--c-blue-soft); border-radius: 10px; }
.appt-tx { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.title { margin: 6px 0 -2px; font-size: 18px; font-weight: 800; color: var(--c-ink); }
.form { display: flex; flex-direction: column; gap: 16px; }
.field { position: relative; }
.field-label { font-size: 13px; font-weight: 600; }
.locked { color: var(--c-blue-deep); font-weight: 600; background: var(--c-blue-soft); border-color: transparent; opacity: 1; }
.opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.opt { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; font-size: 13px; color: #4b5463; background: #f4f6f9; border-radius: 12px; transition: all 0.18s; }
.opt:hover { background: #eceff4; }
.opt.on { font-weight: 700; color: var(--c-primary-deep); background: var(--c-primary-soft); box-shadow: inset 0 0 0 1px rgba(253, 139, 39, 0.45); }
.box { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: #fff; background: #fff; border-radius: 5px; box-shadow: inset 0 0 0 1.5px #c9d0da; transition: all 0.18s; }
.opt.on .box { background: var(--c-primary); box-shadow: none; }
.area { min-height: 96px; padding-bottom: 22px; resize: none; line-height: 1.6; }
.count { position: absolute; right: 12px; bottom: 8px; }
.tip { display: flex; align-items: center; gap: 6px; color: var(--c-gray); }
</style>
