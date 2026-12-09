<script setup>
import { inject, ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'

const nav = inject('nav')
const list = ref([
  { id: 1, name: '张女士', phone: '138****2888', addr: '上海市 上海市 静安区 南京西路 1288 号 8F', def: true },
  { id: 2, name: '张女士', phone: '138****2888', addr: '北京市 北京市 朝阳区 建国路 88 号 10F', def: false },
])
const editing = ref(null)

function setDefault(a) {
  list.value.forEach((x) => (x.def = x.id === a.id))
  nav.toast('已设为默认地址')
}
function remove(a) {
  list.value = list.value.filter((x) => x.id !== a.id)
  nav.toast('地址已删除')
}
function open(a) {
  editing.value = a ? { ...a } : { id: 0, name: '', phone: '', addr: '', def: false }
}
function save() {
  const e = editing.value
  if (!e.name.trim() || !e.phone.trim() || !e.addr.trim()) return nav.toast('请完整填写收货信息')
  if (e.id) Object.assign(list.value.find((x) => x.id === e.id), e)
  else list.value.push({ ...e, id: Date.now() })
  editing.value = null
  nav.toast('地址已保存')
}
</script>

<template>
  <AppScreen title="收货地址">
    <template #footer><button class="btn btn-primary btn-block" @click="open()"><Icon name="plus" :size="16" />新增地址</button></template>
    <template #overlay>
      <div v-if="editing" class="mask" @click.self="editing = null">
        <div class="sheet" role="dialog" :aria-label="editing.id ? '编辑地址' : '新增地址'">
          <div class="between"><b>{{ editing.id ? '编辑地址' : '新增地址' }}</b><button aria-label="关闭" @click="editing = null"><Icon name="close" :size="18" /></button></div>
          <label class="field"><span class="field-label">收货人</span><input v-model="editing.name" class="input" placeholder="请输入姓名" /></label>
          <label class="field"><span class="field-label">手机号</span><input v-model="editing.phone" class="input num" type="tel" placeholder="请输入手机号" /></label>
          <label class="field"><span class="field-label">详细地址</span><textarea v-model="editing.addr" class="input" placeholder="省市区、街道、门牌号"></textarea></label>
          <button class="btn btn-primary btn-block" @click="save">保存</button>
        </div>
      </div>
    </template>
    <div class="pad stack">
      <article v-for="a in list" :key="a.id" class="card card-pad item">
        <span class="row"><b class="t-14">{{ a.name }}</b><span class="t-13 muted num">{{ a.phone }}</span></span>
        <span class="t-13">{{ a.addr }}</span>
        <div class="between foot">
          <span v-if="a.def" class="tag">默认地址</span>
          <button v-else class="t-12 muted" @click="setDefault(a)">设为默认</button>
          <span class="row">
            <button class="t-12 muted row" style="gap: 3px" @click="open(a)"><Icon name="edit" :size="14" />编辑</button>
            <button class="t-12 muted row" style="gap: 3px" @click="remove(a)"><Icon name="trash" :size="14" />删除</button>
          </span>
        </div>
      </article>
      <p v-if="!list.length" class="empty t-13 muted">还没有收货地址</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.item { display: flex; flex-direction: column; gap: 6px; }
.foot { padding-top: 10px; margin-top: 4px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
.mask { position: absolute; inset: 0; z-index: 40; display: flex; align-items: flex-end; background: rgba(15, 25, 40, 0.45); }
.sheet { display: flex; flex-direction: column; gap: 12px; width: 100%; padding: 18px 16px 34px; background: #fff; border-radius: 22px 22px 0 0; }
</style>
