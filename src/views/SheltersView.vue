<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const router = useRouter()
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.sheltersNear }}</h1>
  <p class="muted m-0">{{ store.t.openFirst }}</p>
  <Card v-for="s in store.shelters" :key="s.name">
    <div class="flex items-center justify-between gap-2">
      <div class="font-bold"><span aria-hidden="true">🏠 </span>{{ s.name }}</div>
      <Pill :tone="s.status === 'open' ? 'ok' : 'danger'">{{ s.status.toUpperCase() }}</Pill>
    </div>
    <div class="my-2 h-2 overflow-hidden rounded bg-wire" role="progressbar" :aria-valuenow="s.pct" aria-valuemin="0" aria-valuemax="100" :aria-label="`${s.name} capacity`">
      <div class="h-full" :class="s.status === 'open' ? 'bg-ok' : 'bg-danger'" :style="{ width: s.pct + '%' }" />
    </div>
    <div class="muted"><span aria-hidden="true">🚶 </span>{{ s.walk }} min walk</div>
  </Card>
  <ActionButton variant="primary" block @click="router.push('/route')">{{ store.t.showSafeRoute }}</ActionButton>
</template>
