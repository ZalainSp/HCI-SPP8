<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Chip from '../components/ui/Chip.vue'
import NoteBlock from '../components/ui/NoteBlock.vue'
import { reportTypeLabel, severityLabel } from '../data/i18n'

const store = useAppStore()
const router = useRouter()
const showDetails = ref(false)

const types = [
  { value: 'Water', icon: '💧' }, { value: 'Road', icon: '🚧' },
  { value: 'Help', icon: '🆘' }, { value: 'Power', icon: '⚡' },
]
const severities = [
  { value: 'A little', tone: 'ok' },
  { value: 'A lot', tone: 'warn' },
  { value: 'Dangerous', tone: 'danger' },
]

const presets = computed(() => (
  store.lang === 'es'
    ? ['El agua llega a mi puerta', 'La calle está bajo el agua', 'La gente necesita ayuda', 'No hay electricidad']
    : ['Water at my door', 'Road is under water', 'People need help', 'Power is out']
))

function addNote(text) {
  store.report.note = store.report.note ? `${store.report.note}. ${text}` : text
}

function send() {
  store.sendReport()
  router.push('/report/saved')
}
</script>

<template>
  <h1 class="view-title">{{ store.t.whatSee }}</h1>
  <div class="grid grid-cols-2 gap-2.5">
    <Chip v-for="item in types" :key="item.value" :active="store.report.type === item.value" @click="store.setReportField('type', item.value)">
      <span class="inline-flex items-center gap-1.5"><span aria-hidden="true">{{ item.icon }}</span>{{ reportTypeLabel(item.value, store.lang) }}</span>
    </Chip>
  </div>
  <p class="m-0 text-sm font-semibold text-mute">{{ store.t.howBad }}</p>
  <div class="grid grid-cols-3 gap-2">
    <Chip
      v-for="sev in severities"
      :key="sev.value"
      :active="store.report.severity === sev.value"
      :tone="sev.tone"
      @click="store.setReportField('severity', sev.value)"
    >
      {{ severityLabel(sev.value, store.lang) }}
    </Chip>
  </div>
  <NoteBlock>📍 {{ store.t.yourSpot }}</NoteBlock>

  <!-- Optional details: opens above the send button, so there is only ever one send action -->
  <template v-if="showDetails">
    <label class="sr-only" for="report-note">{{ store.t.addDetails }}</label>
    <textarea
      id="report-note"
      v-model="store.report.note"
      :placeholder="store.t.tellUs"
      class="min-h-[108px] w-full resize-y rounded-[14px] border-[1.5px] border-line bg-card px-[14px] py-[12px] text-[16px] text-ink placeholder:text-mute"
    />
    <div class="grid grid-cols-2 gap-2">
      <Chip v-for="preset in presets" :key="preset" @click="addNote(preset)">
        {{ preset }}
      </Chip>
    </div>
  </template>
  <ActionButton v-else block @click="showDetails = true">{{ store.t.addDetailsOptional }}</ActionButton>

  <!-- The one and only send button. Same label, same place, with or without details. -->
  <ActionButton variant="primary" block @click="send">{{ store.t.sendNow }}</ActionButton>
</template>