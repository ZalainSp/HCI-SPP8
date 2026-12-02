<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Chip from '../components/ui/Chip.vue'
import NoteBlock from '../components/ui/NoteBlock.vue'
const store = useAppStore()
const router = useRouter()
const types = [
  { value: 'Water', icon: '💧' }, { value: 'Road', icon: '🚧' },
  { value: 'Help', icon: '🆘' }, { value: 'Power', icon: '⚡' },
]
const severities = [
  { value: 'A little', tone: 'ok' },
  { value: 'A lot', tone: 'warn' },
  { value: 'Dangerous', tone: 'danger' },
]
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.whatSee }}</h1>
  <div class="grid grid-cols-2 gap-2.5">
    <Chip v-for="item in types" :key="item.value" :active="store.report.type === item.value" @click="store.setReportField('type', item.value)">
      <span aria-hidden="true">{{ item.icon }} </span>{{ item.value }}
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
      {{ sev.value }}
    </Chip>
  </div>
  <NoteBlock>📍 {{ store.t.yourSpot }}</NoteBlock>
  <ActionButton variant="primary" block @click="router.push('/report/details')">{{ store.t.nextDetails }}</ActionButton>
</template>
