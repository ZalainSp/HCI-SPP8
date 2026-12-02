<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import Card from '../components/ui/Card.vue'
import Chip from '../components/ui/Chip.vue'
import NoteBlock from '../components/ui/NoteBlock.vue'
const store = useAppStore()
const router = useRouter()
const max = computed(() => store.chartMax)
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.past }}</h1>
  <div class="flex gap-2.5">
    <Chip v-for="s in store.sources" :key="s" :active="store.source === s" @click="store.source = s">{{ s }}</Chip>
  </div>
  <div class="flex overflow-hidden rounded-xl border-[1.5px] border-ink" role="group" aria-label="Time range">
    <button v-for="r in store.ranges" :key="r" type="button" class="flex-1 py-[11px] font-bold" :class="store.range === r ? 'bg-ink text-bg' : 'bg-transparent text-ink'" @click="store.range = r">{{ r }}</button>
  </div>
  <Card>
    <p class="muted mt-0">{{ store.t.waterLevel }} — {{ store.source.toLowerCase() }}, {{ store.range.toLowerCase() }} ({{ store.t.sampleData }})</p>
    <div class="flex h-[150px] items-end gap-2">
      <button v-for="(v, i) in store.chartValues" :key="i" type="button" class="flex flex-1 flex-col items-center gap-1" :aria-label="`${store.labels[store.range][i]} ${v.toFixed(1)} meters`" @click="store.selectedPeak = i; router.push(`/past/peak/${i}`)">
        <span class="muted text-[11px]">{{ v.toFixed(1) }}m</span>
        <div class="w-full rounded-t-md transition-[height] duration-300" :class="v === max ? 'bg-danger' : 'bg-[#9aa3ae]'" :style="{ height: (v / max) * 120 + 'px' }" />
        <span class="muted text-[11px]">{{ store.labels[store.range][i] }}</span>
      </button>
    </div>
  </Card>
  <NoteBlock>💡 {{ store.t.tapBar }}</NoteBlock>
</template>
