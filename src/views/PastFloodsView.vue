<script setup>
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import Card from '../components/ui/Card.vue'
import Chip from '../components/ui/Chip.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const router = useRouter()
const values = computed(() => store.chartValues)
const labels = computed(() => store.labels[store.range])
const max = computed(() => store.chartMax)
const maxIndex = computed(() => values.value.indexOf(max.value))
const activeIndex = computed(() => {
  const selected = store.selectedPeak
  return selected != null && selected >= 0 && selected < values.value.length ? selected : maxIndex.value
})
const activeValue = computed(() => values.value[activeIndex.value] ?? 0)
const activeLabel = computed(() => labels.value[activeIndex.value] ?? '')
const peakValue = computed(() => max.value)
const peakLabel = computed(() => labels.value[maxIndex.value] ?? '')
watch(
  () => [store.source, store.range, values.value.length],
  () => {
    if (store.selectedPeak == null || store.selectedPeak < 0 || store.selectedPeak >= values.value.length) {
      store.selectedPeak = values.value.length - 1
    }
  },
  { immediate: true },
)
function selectBar(i) { store.selectedPeak = i }
function openDetails() { router.push(`/past/peak/${activeIndex.value}`) }
function barHeight(v) { return Math.max((v / max.value) * 104, 6) + 'px' }
</script>
<template>
  <h1 class="view-title">{{ store.t.past }}</h1>
  <div class="flex flex-wrap gap-2">
    <Chip v-for="s in store.sources" :key="s" :active="store.source === s" @click="store.setSource(s)">{{ s }}</Chip>
  </div>
  <div class="flex overflow-hidden rounded-[14px] border-[1.5px] border-ink" role="group" aria-label="Time range">
    <button v-for="r in store.ranges" :key="r" type="button" class="min-h-11 flex-1 px-2 text-[14px] font-bold" :class="store.range === r ? 'bg-ink text-bg' : 'bg-transparent text-ink'" :aria-pressed="store.range === r" @click="store.setRange(r)">{{ r }}</button>
  </div>
  <Card>
    <p class="m-0 text-sm text-mute">{{ store.t.waterLevel }} — {{ store.source.toLowerCase() }}, {{ store.range.toLowerCase() }} ({{ store.t.sampleData }})</p>
    <div class="mt-3 flex items-end gap-1.5 overflow-x-auto pb-1">
      <button
        v-for="(v, i) in values"
        :key="i"
        type="button"
        class="flex min-h-[154px] min-w-[44px] flex-1 flex-col items-center justify-end gap-1 rounded-xl border-2 p-1 transition-colors"
        :class="i === activeIndex ? 'border-acc bg-card' : 'border-transparent'"
        :aria-pressed="i === activeIndex"
        :aria-label="`${labels[i]} ${v.toFixed(1)} meters`"
        @click="selectBar(i)"
      >
        <span class="h-3 text-[10px] font-bold uppercase tracking-wide" :class="i === maxIndex ? 'text-danger' : 'text-transparent'" aria-hidden="true">{{ i === maxIndex ? store.t.peak : '' }}</span>
        <span class="text-[11px]" :class="i === activeIndex ? 'font-bold text-ink' : 'text-mute'">{{ v.toFixed(1) }}m</span>
        <div class="w-full rounded-t-md" :class="v === max ? 'bg-danger' : 'bg-[#9aa3ae]'" :style="{ height: barHeight(v) }" />
        <span class="text-[11px]" :class="i === activeIndex ? 'font-bold text-ink' : 'text-mute'">{{ labels[i] }}</span>
      </button>
    </div>
  </Card>
  <Card>
    <div class="flex items-start justify-between gap-3">
      <div>
        <div class="text-[11px] font-bold uppercase tracking-wide text-mute">{{ store.t.peak }}</div>
        <div class="mt-1 text-[26px] font-bold leading-none">{{ peakValue.toFixed(1) }} m</div>
        <div class="mt-1 text-sm text-mute">{{ store.t.peakEvent }}</div>
      </div>
      <Pill tone="danger">{{ peakLabel }}</Pill>
    </div>
    <div class="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
      <div class="text-sm text-mute">{{ activeLabel }} {{ store.t.monthSelected }} · <span class="font-bold text-ink">{{ activeValue.toFixed(1) }} m</span></div>
      <button type="button" class="inline-flex min-h-11 items-center rounded-[14px] border-[1.5px] border-ink px-4 text-[14px] font-bold" @click="openDetails">{{ store.t.seeDetails }}</button>
    </div>
  </Card>
</template>
