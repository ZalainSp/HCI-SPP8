<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import NoteBlock from '../components/ui/NoteBlock.vue'
import Card from '../components/ui/Card.vue'
const store = useAppStore()
const pins = [
  { id: 'shelter', x: 24, y: 30, cls: 'bg-ok', emoji: '🏠', label: 'Shelter' },
  { id: 'road', x: 63, y: 43, cls: 'bg-danger', emoji: '🚧', label: 'Blocked road' },
  { id: 'you', x: 38, y: 68, cls: 'bg-info', emoji: '📍', label: 'You are here' },
]
const info = computed(() => {
  if (store.selectedPin === 'shelter') return { tone: 'info', text: store.t.mapShelterInfo }
  if (store.selectedPin === 'road') return { tone: 'danger', text: store.t.mapRoadInfo }
  if (store.selectedPin === 'you') return { tone: 'info', text: store.t.mapYouInfo }
  return null
})
</script>
<template>
  <h1 class="view-title">{{ store.t.hazardMap }}</h1>
  <div class="relative h-[300px] overflow-hidden rounded-[16px] border-[1.5px] border-line bg-map" role="group" aria-label="Hazard map with shelter, blocked road, and your location">
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 358 300" preserveAspectRatio="none" aria-hidden="true">
      <rect width="358" height="300" fill="#e6e8eb" />
      <path d="M0 214 C 56 192, 92 236, 150 224 S 262 194, 358 210" fill="none" stroke="#b9d5e8" stroke-width="18" stroke-linecap="round" />
      <path d="M-24 118 L 104 96 L 214 122 L 382 84" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" />
      <path d="M82 324 L 112 182 L 172 58" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" />
      <rect x="238" y="26" width="92" height="72" rx="14" fill="#d9ead9" />
      <rect x="18" y="224" width="102" height="58" rx="14" fill="#d9ead9" />
      <ellipse cx="232" cy="172" rx="62" ry="36" fill="#f3c9c6" opacity=".72" />
    </svg>
    <div class="absolute left-3 top-3 rounded-full border border-line bg-card px-3 py-1 text-[11px] font-bold text-mute">{{ store.area }}</div>
    <button
      v-for="pin in pins"
      :key="pin.id"
      type="button"
      class="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[18px] text-white shadow-[0_3px_8px_rgba(0,0,0,.25)]"
      :class="pin.cls"
      :style="{ left: pin.x + '%', top: pin.y + '%' }"
      :aria-label="`Map pin: ${pin.label}`"
      :aria-pressed="store.selectedPin === pin.id"
      @click="store.selectedPin = pin.id"
    >
      <span aria-hidden="true">{{ pin.emoji }}</span>
    </button>
  </div>
  <Card padding="p-3">
    <div class="flex items-center justify-around gap-2 text-[11px] font-semibold text-mute">
      <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-ok" aria-hidden="true"></span>{{ store.t.legendShelter }}</span>
      <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-danger" aria-hidden="true"></span>{{ store.t.legendBlocked }}</span>
      <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-info" aria-hidden="true"></span>{{ store.t.legendYou }}</span>
    </div>
  </Card>
  <div aria-live="polite">
    <NoteBlock v-if="info" :tone="info.tone">{{ info.text }}</NoteBlock>
    <p v-else class="muted text-center">{{ store.t.tapPin }}</p>
  </div>
</template>
