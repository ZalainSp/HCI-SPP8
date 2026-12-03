<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import { localized } from '../data/i18n'
import ActionButton from '../components/ui/ActionButton.vue'
import Chip from '../components/ui/Chip.vue'
import Card from '../components/ui/Card.vue'

const store = useAppStore()
const router = useRouter()

const step = ref('compose') // 'compose' | 'confirm'
const severity = ref('safe') // 'safe' | 'warn' | 'danger'
const landmarkIndex = ref(0)
const capacityIndex = ref(0)

const SEVERITIES = [
  { key: 'safe', emoji: '✅', tone: 'ok' },
  { key: 'warn', emoji: '⚠️', tone: 'warn' },
  { key: 'danger', emoji: '⛔', tone: 'danger' },
]

const capacities = computed(() => [
  { label: store.t.plenty, pct: 80, status: 'open' },
  { label: store.t.someRoom, pct: 45, status: 'open' },
  { label: store.t.full, pct: 100, status: 'full' },
])

const selectedShelter = computed(() => store.shelters[landmarkIndex.value])
const selectedCapacity = computed(() => capacities.value[capacityIndex.value])
const currentSeverity = computed(() => SEVERITIES.find((s) => s.key === severity.value))

function severityLabel(key) {
  return key === 'safe' ? store.t.statusSafe : key === 'warn' ? store.t.statusWarn : store.t.statusDanger
}
function goReview() {
  step.value = 'confirm'
}
function goEdit() {
  step.value = 'compose'
}
function confirmSend() {
  const c = selectedCapacity.value
  store.postCouncilUpdate({
    area: store.area,
    severity: severity.value,
    landmarkIndex: landmarkIndex.value,
    status: c.status,
    pct: c.pct,
  })
  router.push('/council/sent')
}
</script>

<template>
  <h1 class="view-title">{{ store.t.postUpdate }}</h1>

  <template v-if="step === 'compose'">
    <p class="muted m-0">1. {{ store.t.howSerious }}</p>
    <div class="grid grid-cols-3 gap-2.5">
      <button
        v-for="s in SEVERITIES"
        :key="s.key"
        type="button"
        class="flex flex-col items-center gap-1.5 rounded-[14px] border-2 px-2 py-4 text-[15px] font-bold"
        :class="severity === s.key
          ? (s.tone === 'ok' ? 'border-ok bg-ok text-white' : s.tone === 'warn' ? 'border-warn bg-warn text-[#2a1d00]' : 'border-danger bg-danger text-white')
          : (s.tone === 'ok' ? 'border-ok bg-card text-ok' : s.tone === 'warn' ? 'border-warn bg-card text-warn' : 'border-danger bg-card text-danger')"
        :aria-pressed="severity === s.key"
        @click="severity = s.key"
      >
        <span class="text-[26px]" aria-hidden="true">{{ s.emoji }}</span>
        <span>{{ severityLabel(s.key) }}</span>
      </button>
    </div>

    <p class="muted m-0">2. {{ store.t.whichShelter }}</p>
    <div class="flex flex-wrap gap-2">
      <Chip v-for="(sh, i) in store.shelters" :key="sh.name" :active="landmarkIndex === i" @click="landmarkIndex = i">
        {{ localized(sh, 'name', store.lang) }}
      </Chip>
    </div>

    <p class="muted m-0">3. {{ store.t.howMuchRoom }}</p>
    <div class="flex flex-wrap gap-2">
      <Chip
        v-for="(c, i) in capacities"
        :key="c.label"
        :active="capacityIndex === i"
        :tone="c.status === 'open' ? 'ok' : 'danger'"
        @click="capacityIndex = i"
      >
        {{ c.label }}
      </Chip>
    </div>

    <ActionButton variant="primary" block class="mt-2" @click="goReview">{{ store.t.reviewUpdate }}</ActionButton>
  </template>

  <template v-else>
    <div
      v-if="severity === 'danger'"
      class="rounded-[14px] border-2 border-danger bg-dangerl px-[14px] py-[11px] text-[14px] font-semibold text-danger"
    >
      ⚠ {{ store.t.dangerWarningPrefix }} {{ store.area }} {{ store.t.dangerWarningSuffix }}
    </div>

    <p class="muted m-0 font-semibold">{{ store.t.residentsWillSee }}</p>
    <div
      class="rounded-[22px] px-4 py-[26px] text-center"
      :class="severity === 'safe' ? 'bg-ok text-white' : severity === 'warn' ? 'bg-warn text-[#2a1d00]' : 'bg-danger text-white'"
    >
      <p class="m-0 flex items-center justify-center gap-2 text-[22px] font-bold leading-tight tracking-[-0.01em]">
        <span aria-hidden="true">{{ currentSeverity.emoji }}</span>
        <span>{{ store.t[severity][0] }}</span>
      </p>
      <p class="mt-1.5 text-sm font-semibold opacity-[.92]">{{ store.t[severity][1] }}</p>
    </div>

    <Card>
      <div class="text-[15px] font-bold">{{ localized(selectedShelter, 'name', store.lang) }}</div>
      <div class="muted mt-1">{{ selectedCapacity.label }} · {{ selectedCapacity.status === 'open' ? store.t.open : store.t.full }}</div>
    </Card>

    <div class="flex gap-2.5">
      <ActionButton block @click="goEdit">{{ store.t.edit }}</ActionButton>
      <ActionButton variant="primary" block @click="confirmSend">{{ store.t.sendUpdate }}</ActionButton>
    </div>
  </template>
</template>