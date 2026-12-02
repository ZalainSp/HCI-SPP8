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
  return store.selectedPeak != null ? vals[store.selectedPeak] : Math.max(...vals)
})
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.planningSummary }}</h1>
  <Card>
    <div class="font-bold">Evacuation planning</div>
    <div class="muted">Based on a {{ value.toFixed(1) }}m {{ store.source.toLowerCase() }} reading in {{ store.area }}.</div>
  </Card>
  <div class="grid grid-cols-2 gap-2.5">
    <Card class="text-center">
      <div class="text-[34px] font-extrabold text-danger">{{ store.roads[store.area] }}</div>
      <div>{{ store.t.roadsAvoid }}</div>
    </Card>
    <Card class="text-center">
      <div class="text-[34px] font-extrabold text-ok">{{ open }}</div>
      <div>{{ store.t.sheltersUse }}</div>
    </Card>
  </div>
  <ActionButton variant="primary" block @click="router.push('/past')">{{ store.t.donePast }}</ActionButton>
</template>
