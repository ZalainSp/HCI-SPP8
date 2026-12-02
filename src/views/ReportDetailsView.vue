<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Chip from '../components/ui/Chip.vue'
import { reportTypeLabel, severityLabel } from '../data/i18n'
const store = useAppStore()
const router = useRouter()
const presets = computed(() => (
  store.lang === 'es'
    ? ['El agua llega a mi puerta', 'La calle está bajo el agua', 'La gente necesita ayuda', 'No hay electricidad']
    : ['Water at my door', 'Road is under water', 'People need help', 'Power is out']
))
function addNote(text) {
  store.report.note = store.report.note ? `${store.report.note}. ${text}` : text
}
function send() { store.sendReport(); router.push('/report/saved') }
</script>
<template>
  <h1 class="view-title">{{ store.t.addDetails }}</h1>
  <p class="muted m-0">{{ store.t.optionalSkip }}</p>
  <div class="inline-flex self-start rounded-full border-[1.5px] border-line bg-card px-4 py-2 text-[14px] font-bold">
    {{ reportTypeLabel(store.report.type, store.lang) }} — {{ severityLabel(store.report.severity, store.lang) }}
  </div>
  <label class="sr-only" for="report-note">{{ store.t.addDetails }}</label>
  <textarea id="report-note" v-model="store.report.note" :placeholder="store.t.tellUs" class="min-h-[108px] w-full resize-y rounded-[14px] border-[1.5px] border-line bg-card px-[14px] py-[12px] text-[16px] text-ink placeholder:text-mute" />
  <div class="grid grid-cols-2 gap-2">
    <Chip v-for="preset in presets" :key="preset" @click="addNote(preset)">{{ preset }}</Chip>
  </div>
  <ActionButton variant="primary" block @click="send">{{ store.t.sendReport }}</ActionButton>
  <ActionButton block @click="send">{{ store.t.skipSend }}</ActionButton>
</template>
