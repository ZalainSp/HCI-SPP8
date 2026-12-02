<script setup>
import { useAppStore } from '../stores/appStore'
import { localized } from '../data/i18n'
const store = useAppStore()
const toneBg = { ok: 'bg-ok', warn: 'bg-warn', danger: 'bg-danger' }
</script>
<template>
  <h1 class="view-title">{{ store.t.alertsTitle }}</h1>
  <button
    v-for="a in store.alerts"
    :key="a.id"
    type="button"
    class="surface flex min-h-[64px] w-full gap-3 p-[14px] text-left"
    :class="store.readAlerts.includes(a.id) ? 'opacity-[.72]' : ''"
    :aria-expanded="store.readAlerts.includes(a.id)"
    @click="store.toggleAlert(a.id)"
  >
    <div class="flex h-10 w-10 flex-none items-center justify-center rounded-full text-[20px]" :class="toneBg[a.tone]" aria-hidden="true">
      {{ a.emoji }}
    </div>
    <div class="min-w-0 flex-1">
      <div class="text-[16px] font-bold">{{ localized(a, 'title', store.lang) }}</div>
      <div class="mt-0.5 text-[13px] text-mute">{{ localized(a, 'sub', store.lang) }}</div>
      <div v-if="store.readAlerts.includes(a.id)" class="mt-1 text-[13px] text-mute">{{ localized(a, 'detail', store.lang) }}</div>
    </div>
  </button>
  <p class="muted text-center">{{ store.t.tapAlert }}</p>
</template>
