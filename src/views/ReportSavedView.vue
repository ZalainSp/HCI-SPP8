<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Icon from '../components/ui/Icon.vue'
import Pill from '../components/ui/Pill.vue'
import { reportTypeLabel, severityLabel } from '../data/i18n'
const store = useAppStore()
const router = useRouter()
const last = computed(() => store.reports[store.reports.length - 1])
</script>
<template>
  <div class="flex flex-1 flex-col items-center justify-center gap-3 text-center">
    <div class="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-ok text-white">
      <Icon name="check" :size="32" :stroke="3" />
    </div>
    <h1 class="view-title">{{ store.t.reportSaved }}</h1>
    <p class="muted m-0 max-w-[32ch]">{{ store.t.reportSavedBody }}</p>
    <Card v-if="last" class="w-full text-left">
      <div class="text-[16px] font-bold">{{ reportTypeLabel(last.type, store.lang) }} — {{ severityLabel(last.severity, store.lang) }}</div>
      <div v-if="last.note" class="muted mt-1">“{{ last.note }}”</div>
      <div class="muted">{{ last.location }}</div>
    </Card>
    <Pill tone="warn">{{ store.t.waitingCouncil }}</Pill>
  </div>
  <ActionButton variant="primary" block @click="router.push('/')">{{ store.t.backHome }}</ActionButton>
  <ActionButton block @click="router.push('/report')">{{ store.t.anotherReport }}</ActionButton>
</template>
