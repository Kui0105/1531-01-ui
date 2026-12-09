<script setup>
import { computed, inject, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { coaches, products } from '../data.js'

const nav = inject('nav')
const route = useRoute()
const p = computed(() => products.find((x) => x.id === Number(route.query.id)) || products[0])
const specs = ['标准款 33cm', '加长款 45cm', '儿童款 30cm']
const spec = ref(0)
const qty = ref(1)
const params = [
  ['材质', '高密度 EVA + PP 内芯'],
  ['适用', '大腿 / 小腿 / 背部筋膜放松'],
  ['承重', '≤ 150kg'],
  ['发货', '上海仓 · 48 小时内'],
]
</script>

<template>
  <AppScreen :title="p.name" immersive>
    <div class="cover"><img :src="p.img" :alt="p.name" /></div>

    <div class="body pad stack">
      <section class="card card-pad head">
        <div class="between">
          <span class="price big"><small>¥</small>{{ p.price }}<span class="price-del">¥{{ p.old }}</span></span>
          <span class="t-12 muted">已售 {{ p.sold }}</span>
        </div>
        <h1>{{ p.name }}</h1>
        <p class="t-13 muted">{{ p.sub }}</p>
        <div class="row">
          <span class="tag">{{ p.tag }}</span>
          <span class="tag tag-blue">会员 9 折</span>
          <span class="tag tag-gray">7 天无理由</span>
        </div>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">选择规格</h2>
        <div class="row" style="flex-wrap: wrap">
          <button v-for="(s, i) in specs" :key="s" class="chip" :class="{ 'on-blue': spec === i }" :aria-pressed="spec === i" @click="spec = i">{{ s }}</button>
        </div>
        <div class="between">
          <span class="t-14">数量</span>
          <span class="stepper">
            <button aria-label="减少" :disabled="qty <= 1" @click="qty--"><Icon name="minus" :size="14" :stroke="2.4" /></button>
            <b class="num">{{ qty }}</b>
            <button aria-label="增加" @click="qty++"><Icon name="plus" :size="14" :stroke="2.4" /></button>
          </span>
        </div>
      </section>

      <section class="card card-pad rec">
        <span class="avatar-round"><img :src="coaches[0].img" :alt="coaches[0].name" /></span>
        <p class="t-13"><b>{{ coaches[0].name }}推荐：</b>训练后沿肌肉走向缓慢滚动 60-90 秒，可有效缓解延迟性酸痛。</p>
      </section>

      <section class="card card-pad sec">
        <h2 class="sec-title">商品参数</h2>
        <dl class="params">
          <template v-for="r in params" :key="r[0]">
            <dt class="muted">{{ r[0] }}</dt>
            <dd>{{ r[1] }}</dd>
          </template>
        </dl>
      </section>
    </div>

    <template #footer>
      <button class="ico-btn" @click="nav.go('messages')"><Icon name="headset" :size="20" /><span>客服</span></button>
      <button class="ico-btn" @click="nav.go('cart')"><Icon name="cart" :size="20" /><span>购物车</span></button>
      <span class="pair grow">
        <button class="btn btn-blue" @click="nav.toast('已加入购物车')">加入购物车</button>
        <button class="btn btn-primary" @click="nav.go('orderConfirm', { items: `${p.id}|1|标准款` })">立即购买</button>
      </span>
    </template>
  </AppScreen>
</template>

<style scoped>
.cover { height: 360px; background: #eef2f7; }
.cover img { width: 100%; height: 100%; object-fit: cover; }
.body { position: relative; margin-top: -30px; }
.head { display: flex; flex-direction: column; gap: 8px; }
.head h1 { margin: 2px 0 0; font-size: 19px; font-weight: 800; }
.head p { margin: 0; }
.price.big { font-size: 26px; }
.stepper { display: flex; align-items: center; gap: 4px; padding: 3px; background: #f2f4f7; border-radius: 999px; }
.stepper button { display: grid; place-items: center; width: 28px; height: 28px; background: #fff; border-radius: 50%; box-shadow: 0 1px 3px rgba(27, 34, 48, 0.1); }
.stepper button:disabled { opacity: 0.4; }
.stepper b { min-width: 26px; text-align: center; }
.rec { display: flex; align-items: center; gap: 12px; background: linear-gradient(110deg, var(--c-blue-soft), #fff 75%); }
.rec .avatar-round { width: 42px; height: 42px; }
.rec p { margin: 0; line-height: 1.6; color: #3a4456; }
.rec b { color: var(--c-blue-deep); }
.params { display: grid; grid-template-columns: 64px 1fr; gap: 10px 12px; margin: 0; font-size: 13px; }
.params dd { margin: 0; }
.ico-btn { display: flex; flex-direction: column; align-items: center; gap: 2px; width: 40px; font-size: 11px; color: #4a5262; }
.pair { display: flex; overflow: hidden; border-radius: 22px; }
.pair .btn { flex: 1; padding: 0; font-size: 14px; border-radius: 0; box-shadow: none; }
</style>
