<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
const store = useAppStore()
const route = useRoute()
const router = useRouter()
const idx = computed(() => {
  const n = Number(route.params.index)
  return Number.isFinite(n) ? n : store.selectedPeak
})
const values = computed(() => store.chartValues)
const value = computed(() => values.value[idx.value] ?? 0)
const avg = computed(() => {
  const v = values.value
  if (!v.length || idx.value == null) return 0
  return (v.reduce((a, b) => a + b, 0) - value.value) / Math.max(v.length - 1, 1)
})
const mult = computed(() => avg.value ? (value.value / avg.value).toFixed(1) : '1.0')
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.labels[store.range][idx] }} — {{ value.toFixed(1) }}m</h1>
  <Card>This reading was <strong>{{ mult }}×</strong> higher than the average of the other readings shown.</Card>
  <Card>
    <div class="font-bold">{{ store.area }} area</div>
    <div class="muted">Roads cut off: {{ store.roads[store.area] }}</div>
    <div class="muted">Shelters used: {{ store.shelters.filter((s) => s.status === 'open').length }}</div>
  </Card>
  <ActionButton variant="primary" block @click="store.selectedPeak = idx; router.push('/past/summary')">{{ store.t.makePlanning }}</ActionButton>
</template>
