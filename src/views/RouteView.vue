<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const router = useRouter()
const steps = [
  { title: 'You are here', sub: 'Near Main Street shop' },
  { title: 'Church Hill', sub: '3 min — Walk past, do not stop', tone: 'danger', pill: 'FULL' },
  { title: 'Avoid: flooded road', sub: 'River Street. Do not walk here.', tone: 'danger', pill: 'DANGER' },
  { title: 'Community Center', sub: '8 min walk — Room for families and elders', tone: 'ok', pill: 'OPEN' },
]
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.yourSafeWay }}</h1>
  <Card v-for="step in steps" :key="step.title" :class="step.pill === 'FULL' || step.pill === 'DANGER' ? 'border-2 border-danger' : ''">
    <div class="font-bold">{{ step.title }}</div>
    <div class="muted">{{ step.sub }}</div>
    <Pill v-if="step.pill" :tone="step.tone" class="mt-2">{{ step.pill }}</Pill>
  </Card>
  <ActionButton block @click="router.push('/report')"><span aria-hidden="true">📝 </span>{{ store.t.reportHazard }}</ActionButton>
</template>
