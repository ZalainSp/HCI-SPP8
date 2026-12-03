<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
const store = useAppStore()
const router = useRouter()
const open = computed(() => store.shelters.filter((s) => s.status === 'open').length)
const value = computed(() => {
  const vals = store.chartValues
  const selected = store.selectedPeak
  return selected != null && selected >= 0 && selected < vals.length ? vals[selected] : Math.max(...vals)
})
</script>
<template>
  <h1 class="view-title">{{ store.t.planningSummary }}</h1>
  <Card>
    <div class="text-[16px] font-bold">{{ store.t.evacuationPlanning }}</div>
    <div class="muted mt-1">{{ store.t.basedOn }} {{ value.toFixed(1) }}m {{ store.source.toLowerCase() }} {{ store.t.readingIn }} {{ store.area }}.</div>
  </Card>
  <div class="grid grid-cols-2 gap-2.5">
    <Card class="text-center">
      <div class="text-[34px] font-bold leading-none text-danger">{{ store.roads[store.area] }}</div>
      <div class="mt-1 text-sm font-semibold">{{ store.t.roadsAvoid }}</div>
    </Card>
    <Card class="text-center">
      <div class="text-[34px] font-bold leading-none text-ok">{{ open }}</div>
      <div class="mt-1 text-sm font-semibold">{{ store.t.sheltersUse }}</div>
    </Card>
  </div>
  <div class="flex gap-2.5">
    <ActionButton block @click="router.push('/past/saved')">{{ store.t.shareLink }}</ActionButton>
    <ActionButton variant="primary" block @click="router.push('/past/saved')">{{ store.t.saveOffline }}</ActionButton>
  </div>
</template>
