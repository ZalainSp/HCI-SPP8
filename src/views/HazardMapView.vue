<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/appStore'
import NoteBlock from '../components/ui/NoteBlock.vue'
import Icon from '../components/ui/Icon.vue'
const store = useAppStore()
const pins = [
  { id: 'shelter', x: 20, y: 30, cls: 'bg-ok', icon: 'shelter' },
  { id: 'road', x: 55, y: 40, cls: 'bg-danger', icon: 'road' },
  { id: 'you', x: 35, y: 62, cls: 'bg-info', icon: 'pin' },
]
const info = computed(() => {
  if (store.selectedPin === 'shelter') return { tone: 'info', text: '🏠 Community Center — Open, plenty of room.' }
  if (store.selectedPin === 'road') return { tone: 'danger', text: '🚧 River Street — blocked, confirmed 12 min ago.' }
  if (store.selectedPin === 'you') return { tone: 'info', text: '📍 You are here — Near Main Street shop.' }
  return null
})
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.hazardMap }}</h1>
  <div class="relative h-[280px] overflow-hidden rounded-2xl border border-line bg-[repeating-linear-gradient(45deg,var(--card),var(--card)_10px,var(--wire)_10px,var(--wire)_11px)]" role="img" aria-label="Hazard map with shelter, blocked road, and your location">
    <div class="absolute left-[15%] top-[25%] h-[40%] w-[55%] rounded-[45%] bg-danger opacity-35" aria-hidden="true"></div>
    <button
      v-for="pin in pins"
      :key="pin.id"
      type="button"
      class="absolute flex h-[38px] w-[38px] -translate-x-1/2 -translate-y-full rotate-[-45deg] items-center justify-center rounded-[999px_999px_999px_0] border-2 border-white text-white shadow-[0_3px_8px_rgba(0,0,0,.3)]"
      :class="pin.cls"
      :style="{ left: pin.x + '%', top: pin.y + '%' }"
      :aria-label="`Map pin: ${pin.id}`"
      :aria-pressed="store.selectedPin === pin.id"
      @click="store.selectedPin = pin.id"
    >
      <span class="rotate-45"><Icon :name="pin.icon" :size="16" :stroke="2.2" /></span>
    </button>
  </div>
  <div aria-live="polite">
    <NoteBlock v-if="info" :tone="info.tone">{{ info.text }}</NoteBlock>
    <p v-else class="muted text-center">{{ store.t.tapPin }}</p>
  </div>
</template>
