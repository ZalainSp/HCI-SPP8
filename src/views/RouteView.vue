<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const router = useRouter()
const steps = computed(() => [
  { title: store.t.youAreHere, sub: store.t.nearShop, direction: store.t.headNorth },
  { title: store.t.communityCenter, sub: store.t.eightMinWalk, direction: store.t.turnRightSchool, tone: 'ok', pill: store.t.open },
])
</script>
<template>
  <h1 class="view-title">{{ store.t.yourSafeWay }}</h1>
  <Card v-for="(step, i) in steps" :key="step.title">
    <div class="flex gap-3">
      <span class="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-acc text-[13px] font-bold text-white" aria-hidden="true">{{ i + 1 }}</span>
      <div class="min-w-0 flex-1">
        <div class="flex items-center justify-between gap-2">
          <div class="text-[17px] font-bold">{{ step.title }}</div>
          <Pill v-if="step.pill" :tone="step.tone">{{ step.pill }}</Pill>
        </div>
        <div class="mt-0.5 text-sm text-mute">{{ step.sub }}</div>
        <div class="mt-2 text-sm font-semibold text-ink">{{ step.direction }}</div>
      </div>
    </div>
  </Card>
  <Card class="border-2 border-danger">
    <div class="mb-2"><Pill tone="danger">{{ store.t.avoid }}</Pill></div>
    <div class="flex items-start gap-3">
      <span class="text-[20px]" aria-hidden="true">⛔</span>
      <div class="min-w-0">
        <div class="text-[15px] font-bold text-danger">{{ store.t.riverStreetFlooded }}</div>
        <div class="mt-1 text-sm text-mute">{{ store.t.churchHillFull }}</div>
      </div>
    </div>
  </Card>
  <ActionButton block @click="router.push('/report')"><span aria-hidden="true">📝</span><span>{{ store.t.reportHazard }}</span></ActionButton>
</template>
