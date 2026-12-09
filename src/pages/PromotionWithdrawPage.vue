<script setup>
import { inject, reactive } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const balance = 128
const form = reactive({ amount: '', bank: '', name: '', account: '' })

function submit() {
  const amount = Number(form.amount)
  if (!amount || amount <= 0) return nav.toast('请输入提现金额')
  if (amount > balance) return nav.toast('提现金额不能超过可提现余额')
  if (!form.bank.trim() || !form.name.trim()) return nav.toast('请完善开户银行与开户姓名')
  if (!/^\d{12,19}$/.test(form.account.replace(/\s/g, ''))) return nav.toast('请输入正确的银行账号')
  nav.toast('提现申请已提交，等待审核')
  nav.go('withdrawalRecords')
}
</script>

<template>
  <AppScreen title="佣金提现">
    <template #footer>
      <button class="btn btn-primary grow" @click="submit">提交提现申请</button>
    </template>
    <div class="pad stack">
      <section class="hero">
        <div class="between">
          <span class="t-12 o">可提现金额</span>
          <button class="link t-12" @click="nav.go('withdrawalRecords')">提现记录<Icon name="right" :size="12" /></button>
        </div>
        <b class="num big">¥{{ balance.toFixed(2) }}</b>
      </section>

      <section class="card card-pad sec">
        <div class="field">
          <label class="field-label" for="wd-amount">提现金额<em>*</em></label>
          <div class="amt">
            <span class="cur num">¥</span>
            <input id="wd-amount" v-model="form.amount" class="input num" type="number" inputmode="decimal" placeholder="请输入提现金额" />
            <button class="all t-13" @click="form.amount = String(balance)">全部提现</button>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="wd-bank">开户银行<em>*</em></label>
          <input id="wd-bank" v-model="form.bank" class="input" placeholder="如：招商银行上海静安支行" />
        </div>
        <div class="field">
          <label class="field-label" for="wd-name">开户姓名<em>*</em></label>
          <input id="wd-name" v-model="form.name" class="input" placeholder="请输入持卡人姓名" />
        </div>
        <div class="field">
          <label class="field-label" for="wd-acc">银行账号<em>*</em></label>
          <input id="wd-acc" v-model="form.account" class="input num" inputmode="numeric" placeholder="请输入银行卡号" />
        </div>
      </section>
      <p class="t-12 muted tip">提现申请提交后 1–3 个工作日内审核打款，手续费按 1% 收取，单笔最低 ¥50。</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; gap: 6px; padding: 20px; color: #fff; border-radius: 22px; background: linear-gradient(135deg, #ffa043, var(--c-primary) 45%, var(--c-primary-deep)); }
.o { opacity: 0.9; }
.big { font-size: 32px; font-weight: 800; }
.link { display: inline-flex; align-items: center; gap: 2px; color: #fff; background: none; border: 0; }
.amt { display: flex; align-items: center; gap: 8px; }
.amt .input { flex: 1; min-width: 0; }
.cur { font-size: 20px; font-weight: 800; color: var(--c-ink); }
.all { flex: none; font-weight: 600; color: var(--c-primary-deep); background: none; border: 0; }
.tip { line-height: 1.6; }
</style>
