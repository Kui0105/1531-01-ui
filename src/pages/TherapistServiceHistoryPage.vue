<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppScreen from '../components/AppScreen.vue'
import { customers, findOrder } from '../therapist.js'

const route = useRoute()
const data = computed(() => findOrder(route.query.order) || { customer: customers[0], order: customers[0].orders[0] })
</script>

<template>
  <AppScreen title="服务记录">
    <div class="pad stack">
      <section class="card card-pad">
        <b class="t-15">{{ data.customer.name }} · {{ data.order.name }}</b>
        <span class="t-12 muted block num">剩余 {{ data.order.total - data.order.used }} / {{ data.order.total }} 次 · 有效期至 {{ data.order.expiry }}</span>
      </section>

      <section v-if="data.order.records.length" class="card card-pad">
        <ol class="timeline">
          <li v-for="r in data.order.records" :key="r.time" class="item">
            <img class="store" src="/assets/store-jingan.png" :alt="r.store" />
            <span class="grow info">
              <b class="t-14">{{ r.store }}</b>
              <span class="t-13">{{ r.coach }} · {{ r.service }}</span>
              <time class="t-12 muted num">{{ r.time }}</time>
            </span>
          </li>
        </ol>
      </section>
      <p v-else class="empty t-13 muted">暂无服务记录</p>
    </div>
  </AppScreen>
</template>

<style scoped>
.block { display: block; margin-top: 4px; }
.timeline { margin: 0; padding: 0; list-style: none; }
.item { display: flex; gap: 12px; padding: 12px 0; box-shadow: inset 0 -1px 0 var(--c-line); }
.item:first-child { padding-top: 0; }
.item:last-child { padding-bottom: 0; box-shadow: none; }
.store { flex: none; width: 56px; height: 56px; object-fit: cover; border-radius: 12px; }
.info { display: flex; flex-direction: column; justify-content: center; gap: 3px; min-width: 0; }
.empty { padding: 60px 0; text-align: center; }
</style>
