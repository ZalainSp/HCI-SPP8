<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const route = useRoute()
const router = useRouter()
const values = computed(() => store.chartValues)
const idx = computed(() => {
  const n = Number(route.params.index)
  if (Number.isFinite(n) && n >= 0 && n < values.value.length) return n
  const selected = store.selectedPeak
  if (selected != null && selected >= 0 && selected < values.value.length) return selected
  return values.value.length - 1
})
const value = computed(() => values.value[idx.value] ?? 0)
const label = computed(() => store.labels[store.range][idx.value] ?? '—')
const isPeak = computed(() => value.value === Math.max(...values.value))
const eventLabel = computed(() => (isPeak.value ? store.t.peakEvent : `${label.value} · ${store.range}`))
const avg = computed(() => {
  const v = values.value
  if (!v.length) return 0
  return (v.reduce((a, b) => a + b, 0) - value.value) / Math.max(v.length - 1, 1)
})
const compare = computed(() => {
  const a = avg.value
  const v = value.value
  if (!a) return { mult: '1.0', key: 'higherThanAverage' }
  if (v > a + 0.05) return { mult: (v / a).toFixed(1), key: 'higherThanAverage' }
  if (v < a - 0.05) return { mult: (a / v).toFixed(1), key: 'lowerThanAverage' }
  return { mult: null, key: 'aboutAverage' }
})
</script>
<template>
  <div class="flex items-start justify-between gap-2">
    <h1 class="view-title">{{ label }} — {{ value.toFixed(1) }}m</h1>
    <Pill v-if="isPeak" tone="danger" class="mt-1">{{ store.t.peak }}</Pill>
  </div>
  <Card>
    <div class="text-[16px] font-bold">{{ eventLabel }}</div>
    <p class="mt-1 muted">
      <template v-if="compare.mult">{{ store.t.thisReadingWas }} <strong>{{ compare.mult }}×</strong> {{ store.t[compare.key] }}</template>
      <template v-else>{{ store.t.aboutAverage }}</template>
    </p>
  </Card>
  <Card>
    <div class="text-[16px] font-bold">{{ store.area }} {{ store.t.areaWord }}</div>
    <div class="mt-1 flex items-center justify-between gap-2 text-sm text-mute"><span>{{ store.t.roadsCutOff }}</span><span class="font-bold text-ink">{{ store.roads[store.area] }}</span></div>
    <div class="mt-1 flex items-center justify-between gap-2 text-sm text-mute"><span>{{ store.t.sheltersUsed }}</span><span class="font-bold text-ink">{{ store.shelters.filter((s) => s.status === 'open').length }}</span></div>
  </Card>
  <ActionButton variant="primary" block @click="store.selectedPeak = idx; router.push('/past/summary')">{{ store.t.makePlanning }}</ActionButton>
</template>
