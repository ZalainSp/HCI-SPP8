<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import { localized } from '../data/i18n'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const router = useRouter()
</script>
<template>
  <h1 class="view-title">{{ store.t.sheltersNear }}</h1>
  <p class="muted m-0">{{ store.t.openFirst }}</p>
  <Card v-for="s in store.shelters" :key="s.name">
    <div class="flex items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2 text-[16px] font-bold"><span aria-hidden="true">🏠</span><span class="truncate">{{ localized(s, 'name', store.lang) }}</span></div>
      <Pill :tone="s.status === 'open' ? 'ok' : 'danger'">{{ s.status === 'open' ? store.t.open : store.t.full }}</Pill>
    </div>
    <div class="my-2 h-2 overflow-hidden rounded bg-wire" role="progressbar" :aria-valuenow="s.pct" aria-valuemin="0" aria-valuemax="100" :aria-label="`${localized(s, 'name', store.lang)} ${store.t.capacity}`">
      <div class="h-full" :class="s.status === 'open' ? 'bg-ok' : 'bg-danger'" :style="{ width: s.pct + '%' }" />
    </div>
    <div class="flex items-center justify-between gap-2 text-[13px] text-mute">
      <span>{{ localized(s, 'detail', store.lang) }}</span>
      <span class="whitespace-nowrap">🚶 {{ s.walk }} min</span>
    </div>
  </Card>
  <ActionButton variant="primary" block @click="router.push('/route')">{{ store.t.showSafeRoute }}</ActionButton>
</template>
