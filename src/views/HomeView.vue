<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import Card from '../components/ui/Card.vue'
import Icon from '../components/ui/Icon.vue'
import ActionButton from '../components/ui/ActionButton.vue'

const store = useAppStore()
const router = useRouter()
const status = computed(() => store.currentArea.status)
const statusText = computed(() => store.t[status.value])
const statusMeta = computed(() => ({
  safe: { cls: 'bg-ok text-white', emoji: '✅' },
  warn: { cls: 'bg-warn text-[#2a1d00]', emoji: '⚠️' },
  danger: { cls: 'bg-danger text-white', emoji: '⛔' },
}[status.value]))
</script>

<template>
  <button type="button" class="surface flex min-h-[54px] items-center justify-between px-[14px] text-left font-bold" @click="router.push('/choose-area')">
    <span class="inline-flex items-center gap-2"><Icon name="pin" :size="18" class="text-acc" /> {{ store.area }}</span>
    <span class="text-sm font-semibold text-mute">{{ store.t.change }}</span>
  </button>

  <section class="rounded-[22px] px-4 py-[26px] text-center" :class="statusMeta.cls" aria-live="polite">
    <p class="m-0 flex items-center justify-center gap-2 text-[26px] font-bold leading-tight tracking-[-0.01em]">
      <span aria-hidden="true">{{ statusMeta.emoji }}</span>
      <span>{{ statusText[0] }}</span>
    </p>
    <p class="mt-1.5 text-sm font-semibold opacity-[.92]">{{ statusText[1] }}</p>
  </section>

  <ActionButton v-if="status !== 'safe'" variant="primary" block @click="router.push('/what-to-do')">
    {{ store.t.what }}
  </ActionButton>

  <div class="grid grid-cols-3 gap-2.5">
    <ActionButton @click="router.push('/shelters')"><span aria-hidden="true">🏠</span><span>{{ store.t.shelters }}</span></ActionButton>
    <ActionButton @click="router.push('/route')"><span aria-hidden="true">🧭</span><span>{{ store.t.routes }}</span></ActionButton>
    <ActionButton @click="router.push('/report')"><span aria-hidden="true">📝</span><span>{{ store.t.report }}</span></ActionButton>
  </div>

  <Card>
    <div class="flex items-center gap-1.5 text-[16px] font-bold text-info"><Icon name="shield" :size="18" /> {{ store.t.verified }}</div>
    <p class="mt-1 muted">{{ store.t.verifiedBody }}</p>
  </Card>

  <div class="grid grid-cols-2 gap-2">
    <Card padding="p-3" class="text-center">
      <div class="text-[20px] font-bold">{{ store.reports.length }}</div>
      <div class="muted text-xs">{{ store.t.reportsSent }}</div>
    </Card>
    <Card padding="p-3" class="text-center">
      <div class="text-[20px] font-bold text-ok">{{ store.verifiedCount }}</div>
      <div class="muted text-xs">{{ store.t.verifiedToday }}</div>
    </Card>
  </div>
</template>
