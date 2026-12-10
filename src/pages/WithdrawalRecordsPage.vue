<script setup>
import { computed, inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const tabs = ['全部', '待审核', '待打款', '已打款', '已拒绝']
const tab = ref('全部')
const months = ['全部月份', '2026-11', '2026-10']
const month = ref('全部月份')
const records = [
  { amt: 100, fee: 1, s: '已打款', t: '2026-11-08 15:20', no: 'WD2026110801', msg: '已打款至招商银行（尾号 6621）' },
  { amt: 80, fee: 0.8, s: '待打款', t: '2026-11-06 11:32', no: 'WD2026110601' },
  { amt: 50, fee: 0, s: '待审核', t: '2026-11-04 09:18', no: 'WD2026110401' },
  { amt: 60, fee: 0, s: '已拒绝', t: '2026-10-29 16:05', no: 'WD2026102901', msg: '开户姓名与实名信息不一致' },
]
const list = computed(() =>
  records.filter((r) => (tab.value === '全部' || r.s === tab.value) && (month.value === '全部月份' || r.t.startsWith(month.value))),
)
const tone = { 待审核: 'wait', 待打款: 'wait', 已打款: 'ok', 已拒绝: 'off' }
const net = (r) => (r.s === '已拒绝' ? 0 : r.amt - r.fee)
const voucher = ref(null)
function openRecord(r) {
  if (r.s === '已打款') voucher.value = r
  else nav.toast(r.msg || '提现处理中，请耐心等待')
}
</script>

<template>
  <AppScreen title="提现记录">
    <div class="pad stack">
      <div class="between">
        <span class="t-13 muted">提现月份</span>
        <select v-model="month" class="month t-13" aria-label="提现月份">
          <option v-for="m in months" :key="m">{{ m }}</option>
        </select>
      </div>
      <div class="chips">
        <button v-for="t in tabs" :key="t" class="chip" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <button v-for="r in list" :key="r.no" class="card card-pad sec rec" @click="openRecord(r)">
        <div class="between">
          <b class="t-15 num">提现金额 ¥{{ r.amt.toFixed(2) }}</b>
          <span class="tag" :class="tone[r.s]">{{ r.s }}<Icon v-if="r.msg" name="right" :size="11" /></span>
        </div>
        <div class="between t-13"><span class="muted">提现手续费</span><span class="num">¥{{ r.fee.toFixed(2) }}</span></div>
        <div class="between t-13"><span class="muted">到账金额</span><b class="num t-orange">¥{{ net(r).toFixed(2) }}</b></div>
        <div class="between t-12 muted num meta"><span>提现时间 {{ r.t }}</span><span>{{ r.no }}</span></div>
      </button>
      <p v-if="!list.length" class="t-13 muted empty">暂无提现记录</p>
    </div>
    <div v-if="voucher" class="mask" @click.self="voucher = null">
      <div class="dlg" role="dialog" aria-label="打款凭证">
        <div class="between">
          <b class="t-16">打款凭证</b>
          <button class="x" aria-label="关闭" @click="voucher = null"><Icon name="close" :size="16" /></button>
        </div>
        <img src="/assets/withdraw-receipt.png" alt="招商银行电子回单，佣金提现打款凭证" class="pic" />
        <div class="between t-13"><span class="muted">打款金额</span><b class="num t-orange">¥{{ net(voucher).toFixed(2) }}</b></div>
        <div class="between t-13"><span class="muted">打款账户</span><span>{{ voucher.msg.replace('已打款至', '') }}</span></div>
        <div class="between t-13"><span class="muted">提现单号</span><span class="num">{{ voucher.no }}</span></div>
      </div>
    </div>
  </AppScreen>
</template>

<style scoped>
.month { height: 32px; padding: 0 10px; color: var(--c-ink); border: 0; border-radius: 16px; background: #fff; }
.rec { width: 100%; text-align: left; border: 0; }
.tag { display: inline-flex; align-items: center; gap: 2px; padding: 2px 8px; font-size: 12px; font-weight: 600; border-radius: 8px; }
.tag.wait { color: var(--c-primary-deep); background: #fff3e6; }
.tag.ok { color: var(--c-blue); background: var(--c-blue-soft); }
.tag.off { color: #c2413a; background: #fdecec; }
.meta { padding-top: 10px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 20px 0; text-align: center; }
.mask { position: absolute; inset: 0; z-index: 40; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(15, 25, 40, 0.55); }
.dlg { display: flex; flex-direction: column; gap: 12px; width: 100%; padding: 18px 16px; background: #fff; border-radius: 20px; }
.t-16 { font-size: 16px; }
.x { display: grid; place-items: center; width: 28px; height: 28px; color: var(--c-muted); background: var(--c-bg, #f4f6fa); border: 0; border-radius: 50%; }
.pic { width: 100%; max-height: 360px; object-fit: contain; background: #f6f7fa; border-radius: 12px; }
</style>
