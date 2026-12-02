<script setup>
import { useAppStore } from '../stores/appStore'
import Card from '../components/ui/Card.vue'
import Icon from '../components/ui/Icon.vue'
const store = useAppStore()
const toneBg = { ok: 'bg-ok', warn: 'bg-warn', danger: 'bg-danger' }
function toggle(id) { store.markAlertRead(id) }
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.alertsTitle }}</h1>
  <button
    v-for="a in store.alerts"
    :key="a.id"
    type="button"
    class="surface flex w-full gap-3 p-[13px] text-left"
    :class="store.readAlerts.includes(a.id) ? 'opacity-[.72]' : ''"
    :aria-expanded="store.readAlerts.includes(a.id)"
    @click="toggle(a.id)"
  >
    <div class="flex h-10 w-10 flex-none items-center justify-center rounded-full text-white" :class="toneBg[a.tone]">
      <Icon :name="a.icon" :size="19" />
    </div>
    <div class="min-w-0 flex-1">
      <div class="font-bold">{{ a.title }}</div>
      <div class="muted">{{ a.sub }}</div>
      <div v-if="store.readAlerts.includes(a.id)" class="muted mt-1">{{ a.detail }}</div>
    </div>
  </button>
  <p class="muted text-center">{{ store.t.tapAlert }}</p>
</template>
