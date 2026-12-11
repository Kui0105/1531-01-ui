<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { PEER_MAX, peers } from '../therapist.js'

const nav = inject('nav')
const route = useRoute()
const peer = computed(() => peers.find((p) => p.id === route.query.id) || peers[0])
const readOnly = computed(() => peer.value.status === '已评价')
const score = ref(0)
const comment = ref('')
const confirmOpen = ref(false)
const shown = computed(() => (readOnly.value ? peer.value.score : score.value))

function submit() {
  if (!score.value) return nav.toast('请拖动滑块完成互评评分')
  confirmOpen.value = true
}
function confirm() {
  Object.assign(peer.value, { status: '已评价', score: score.value, comment: comment.value.trim() })
  confirmOpen.value = false
  nav.toast('互评已提交')
  nav.back()
}
</script>

<template>
  <AppScreen title="同事评价">
    <div class="pad stack">
      <section class="card card-pad who">
        <img class="cover" :src="peer.avatar" :alt="peer.name" />
        <span class="grow">
          <b class="t-16">{{ peer.name }}</b>
          <span class="t-12 muted block">{{ peer.title }} · 康复师互评 0-{{ PEER_MAX }} 分</span>
        </span>
        <span class="tag" :class="{ 'tag-gray': readOnly }">{{ peer.status }}</span>
      </section>

      <section class="card card-pad field">
        <b class="t-14">互评评分</b>
        <div class="scoreline"><b class="num">{{ shown.toFixed(1) }}</b><span class="t-13 muted num">/ {{ PEER_MAX.toFixed(1) }} 分</span></div>
        <div v-if="readOnly" class="track" role="img" :aria-label="`${shown.toFixed(1)} 分，共 ${PEER_MAX} 分`"><i :style="{ width: `${(shown / PEER_MAX) * 100}%` }"></i></div>
        <template v-else>
          <input
            v-model.number="score"
            type="range"
            class="range"
            min="0"
            :max="PEER_MAX"
            step="0.1"
            :style="{ '--p': `${(score / PEER_MAX) * 100}%` }"
            :aria-label="`互评评分，0至${PEER_MAX}分，步长0.1分`"
          />
          <div class="between t-12 muted num"><span>0</span><span>{{ PEER_MAX.toFixed(1) }}</span></div>
        </template>
        <span class="t-12 muted">请从协作配合、专业支持、沟通效率综合评分</span>
      </section>

      <section class="card card-pad field">
        <label for="peer-comment" class="t-14"><b>补充评价</b></label>
        <p v-if="readOnly" class="t-13 comment">{{ peer.comment || '未填写补充评价' }}</p>
        <textarea v-else id="peer-comment" v-model="comment" class="ta t-14" maxlength="200" placeholder="选填，可描述协作中的亮点或建议"></textarea>
        <span v-if="!readOnly" class="t-12 muted num count">{{ comment.length }}/200</span>
      </section>

      <p v-if="readOnly" class="t-12 muted center">已提交评价 · 仅供查看</p>
      <button v-else class="btn btn-primary full" @click="submit">确认提交</button>
    </div>

    <template #overlay>
      <ConfirmDialog
        :open="confirmOpen"
        title="确认提交互评"
        :message="`对${peer.name}的评分为 ${score.toFixed(1)} 分\n提交后将无法修改本次评分，确认提交？`"
        confirm-text="确认提交"
        @cancel="confirmOpen = false"
        @confirm="confirm"
      />
    </template>
  </AppScreen>
</template>

<style scoped>
.who { display: flex; align-items: center; gap: 12px; }
.cover { flex: none; width: 64px; height: 64px; object-fit: cover; object-position: top; background: var(--c-blue-soft); border-radius: 16px; }
.block { display: block; margin-top: 4px; }
.field { display: flex; flex-direction: column; gap: 10px; }
.scoreline { display: flex; align-items: baseline; gap: 6px; }
.scoreline b { font-size: 32px; line-height: 1.1; color: var(--c-primary); }
.track { height: 8px; overflow: hidden; background: #f1f3f6; border-radius: 4px; }
.track i { display: block; height: 100%; background: var(--c-primary); border-radius: 4px; }
.range { width: 100%; height: 8px; appearance: none; background: linear-gradient(to right, var(--c-primary) var(--p), #f1f3f6 var(--p)); border-radius: 4px; outline: none; }
.range::-webkit-slider-thumb { width: 22px; height: 22px; appearance: none; background: #fff; border: 3px solid var(--c-primary); border-radius: 50%; box-shadow: 0 2px 6px rgba(253, 139, 39, 0.4); cursor: pointer; }
.range::-moz-range-thumb { width: 18px; height: 18px; background: #fff; border: 3px solid var(--c-primary); border-radius: 50%; }
.range:focus-visible::-webkit-slider-thumb { outline: 2px solid var(--c-blue); outline-offset: 2px; }
.ta { min-height: 100px; padding: 12px; line-height: 1.6; resize: none; background: #f7f9fc; border: 1px solid transparent; border-radius: 12px; outline: none; }
.ta:focus { border-color: var(--c-primary); background: #fff; }
.count { align-self: flex-end; }
.comment { margin: 0; padding: 12px; line-height: 1.6; background: #f7f9fc; border-radius: 12px; }
.center { text-align: center; }
.full { width: 100%; }
</style>
