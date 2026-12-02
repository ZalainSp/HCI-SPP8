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
const statusClass = computed(() => ({
  safe: 'bg-gradient-to-br from-[#2a9a5c] to-ok text-white',
  warn: 'bg-gradient-to-br from-[#dba41e] to-warn text-[#2a1d00]',
  danger: 'bg-gradient-to-br from-[#e3453a] to-danger text-white',
}[status.value]))
</script>

<template>
  <button type="button" class="surface flex items-center justify-between px-[15px] py-[13px] text-left font-bold" @click="router.push('/choose-area')">
    <span class="inline-flex items-center gap-2"><Icon name="pin" :size="18" class="text-acc2" /> {{ store.area }}</span>
    <span class="muted">{{ store.t.change }}</span>
  </button>

  <section class="rounded-[20px] px-4 py-[30px] text-center shadow-card" :class="statusClass" aria-live="polite">
    <p class="m-0 flex items-center justify-center gap-2 text-[30px] font-extrabold tracking-[-0.01em]">
      <Icon :name="status === 'safe' ? 'check' : 'bell'" :size="26" />
      <span>{{ statusText[0] }}</span>
    </p>
    <p class="mt-1 text-sm font-semibold opacity-[.92]">{{ statusText[1] }}</p>
  </section>

  <ActionButton v-if="status !== 'safe'" variant="primary" block @click="router.push('/what-to-do')">
    {{ store.t.what }}
  </ActionButton>

  <div class="grid grid-cols-3 gap-2.5">
    <ActionButton @click="router.push('/shelters')"><span aria-hidden="true">🏠 </span>{{ store.t.shelters }}</ActionButton>
    <ActionButton @click="router.push('/route')"><span aria-hidden="true">🧭 </span>{{ store.t.routes }}</ActionButton>
    <ActionButton @click="router.push('/report')"><span aria-hidden="true">📝 </span>{{ store.t.report }}</ActionButton>
  </div>

  <Card>
    <div class="flex items-center gap-1.5 font-bold text-info"><Icon name="shield" :size="18" /> {{ store.t.verified }}</div>
    <p class="mt-1 muted">{{ statusText[1] }}</p>
  </Card>

  <div class="grid grid-cols-2 gap-2">
    <Card padding="p-2.5" class="text-center">
      <div class="text-[20px] font-bold">{{ store.reports.length }}</div>
      <div class="muted text-xs">{{ store.t.reportsSent }}</div>
    </Card>
    <Card padding="p-2.5" class="text-center">
      <div class="text-[20px] font-bold text-ok">{{ store.verifiedCount }}</div>
      <div class="muted text-xs">{{ store.t.verifiedToday }}</div>
    </Card>
  </div>
</template>
