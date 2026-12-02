<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Chip from '../components/ui/Chip.vue'
const store = useAppStore()
const router = useRouter()
const presets = ['Water at my door', 'Road is under water', 'People need help', 'Power is out']
function addNote(text) {
  store.report.note = store.report.note ? `${store.report.note}. ${text}` : text
}
function send() { store.sendReport(); router.push('/report/saved') }
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.addDetails }}</h1>
  <p class="muted m-0">{{ store.t.optionalSkip }}</p>
  <div class="inline-flex self-start rounded-full border-[1.5px] border-line px-[15px] py-[9px] font-bold">
    {{ store.report.type }} — {{ store.report.severity }}
  </div>
  <label class="sr-only" for="report-note">{{ store.t.addDetails }}</label>
  <textarea id="report-note" v-model="store.report.note" :placeholder="store.t.tellUs" class="min-h-[90px] w-full resize-y rounded-xl border-[1.5px] border-line bg-bg px-[13px] py-[11px] text-base text-ink" />
  <div class="grid grid-cols-2 gap-2">
    <Chip v-for="preset in presets" :key="preset" @click="addNote(preset)">{{ preset }}</Chip>
  </div>
  <ActionButton variant="primary" block @click="send">{{ store.t.sendReport }}</ActionButton>
  <ActionButton block @click="send">{{ store.t.skipSend }}</ActionButton>
</template>
