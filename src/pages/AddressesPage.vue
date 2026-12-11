<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { addressBook as list, checkout } from '../checkout.js'

const nav = inject('nav')
const route = useRoute()
const picking = computed(() => route.query.pick === '1')
function choose(a) {
  if (!picking.value) return
  checkout.addressId = a.id
  nav.back()
}
const regions = {
  上海市: { 上海市: ['静安区', '徐汇区', '黄浦区', '浦东新区', '长宁区'] },
  北京市: { 北京市: ['朝阳区', '海淀区', '东城区', '西城区'] },
  浙江省: { 杭州市: ['西湖区', '上城区', '滨江区'], 宁波市: ['海曙区', '鄞州区'] },
  广东省: { 广州市: ['天河区', '越秀区'], 深圳市: ['南山区', '福田区'] },
}
const editing = ref(null)
const cities = computed(() => Object.keys(regions[editing.value?.prov] || {}))
const dists = computed(() => regions[editing.value?.prov]?.[editing.value?.city] || [])
function onProv() {
  editing.value.city = cities.value[0] || ''
  onCity()
}
function onCity() {
  editing.value.dist = dists.value[0] || ''
}

function setDefault(a) {
  list.value.forEach((x) => (x.def = x.id === a.id))
  nav.toast('已设为默认地址')
}
function remove(a) {
  list.value = list.value.filter((x) => x.id !== a.id)
  nav.toast('地址已删除')
}
function open(a) {
  editing.value = a ? { ...a } : { id: 0, name: '', phone: '', prov: '', city: '', dist: '', addr: '', def: !list.value.length }
}
function save() {
  const e = editing.value
  if (!e.name.trim() || !e.phone.trim()) return nav.toast('请填写收货人和手机号')
  if (!e.prov || !e.city || !e.dist) return nav.toast('请选择省市区')
  if (!e.addr.trim()) return nav.toast('请填写详细地址')
  if (e.def) list.value.forEach((x) => (x.def = false))
  if (e.id) Object.assign(list.value.find((x) => x.id === e.id), e)
  else list.value.push({ ...e, id: Date.now() })
  editing.value = null
  nav.toast('地址已保存')
}
</script>

<template>
  <AppScreen :title="picking ? '选择收货地址' : '收货地址'">
    <template #footer><button class="btn btn-primary btn-block" @click="open()"><Icon name="plus" :size="16" />新增地址</button></template>
    <template #overlay>
      <div v-if="editing" class="mask" @click.self="editing = null">
        <div class="sheet" role="dialog" :aria-label="editing.id ? '编辑地址' : '新增地址'">
          <div class="between"><b>{{ editing.id ? '编辑地址' : '新增地址' }}</b><button aria-label="关闭" @click="editing = null"><Icon name="close" :size="18" /></button></div>
          <label class="field"><span class="field-label">收货人</span><input v-model="editing.name" class="input" placeholder="请输入姓名" /></label>
          <label class="field"><span class="field-label">手机号</span><input v-model="editing.phone" class="input num" type="tel" placeholder="请输入手机号" /></label>
          <div class="field">
            <span class="field-label">所在地区</span>
            <div class="region">
              <select v-model="editing.prov" class="input" aria-label="省份" @change="onProv">
                <option value="" disabled>省份</option>
                <option v-for="p in Object.keys(regions)" :key="p">{{ p }}</option>
              </select>
              <select v-model="editing.city" class="input" aria-label="城市" :disabled="!editing.prov" @change="onCity">
                <option value="" disabled>城市</option>
                <option v-for="c in cities" :key="c">{{ c }}</option>
              </select>
              <select v-model="editing.dist" class="input" aria-label="区县" :disabled="!editing.city">
                <option value="" disabled>区县</option>
                <option v-for="d in dists" :key="d">{{ d }}</option>
              </select>
            </div>
          </div>
          <label class="field"><span class="field-label">详细地址</span><textarea v-model="editing.addr" class="input" placeholder="街道、楼栋、门牌号"></textarea></label>
          <label class="def between">
            <span class="t-14">设为默认地址</span>
            <input v-model="editing.def" type="checkbox" class="switch" />
          </label>
          <button class="btn btn-primary btn-block" @click="save">保存</button>
        </div>
      </div>
    </template>
    <div class="pad stack">
      <p v-if="picking" class="t-12 muted">点击地址即可选为本单收货地址</p>
      <article v-for="a in list" :key="a.id" class="card card-pad item" :class="{ on: picking && checkout.addressId === a.id }">
        <component :is="picking ? 'button' : 'div'" class="item-main" @click="choose(a)">
          <span class="row"><b class="t-14">{{ a.name }}</b><span class="t-13 muted num">{{ a.phone }}</span></span>
          <span class="t-13">{{ a.prov }} {{ a.city }} {{ a.dist }} {{ a.addr }}</span>
        </component>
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
.item.on { box-shadow: inset 0 0 0 1.5px var(--c-primary); }
.item-main { display: flex; flex-direction: column; gap: 6px; width: 100%; text-align: left; }
.foot { padding-top: 10px; margin-top: 4px; box-shadow: inset 0 1px 0 var(--c-line); }
.empty { padding: 60px 0; text-align: center; }
.mask { position: absolute; inset: 0; z-index: 40; display: flex; align-items: flex-end; background: rgba(15, 25, 40, 0.45); }
.sheet { display: flex; flex-direction: column; gap: 12px; width: 100%; padding: 18px 16px 34px; background: #fff; border-radius: 22px 22px 0 0; }
.region { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.region .input { min-width: 0; padding-right: 4px; }
.def { padding: 4px 0; }
.switch { appearance: none; position: relative; width: 44px; height: 26px; margin: 0; background: #dfe3ea; border-radius: 13px; transition: background 0.2s; cursor: pointer; }
.switch::after { content: ''; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; background: #fff; border-radius: 50%; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2); transition: transform 0.2s; }
.switch:checked { background: var(--c-primary); }
.switch:checked::after { transform: translateX(18px); }
</style>
