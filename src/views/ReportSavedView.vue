<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Icon from '../components/ui/Icon.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const router = useRouter()
const last = computed(() => store.reports[store.reports.length - 1])
</script>
<template>
  <div class="flex flex-1 flex-col items-center justify-center gap-3 text-center">
    <div class="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-ok text-white shadow-[0_8px_20px_-6px_rgba(31,122,69,.6)]">
      <Icon name="check" :size="32" :stroke="3" />
    </div>
    <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.reportSaved }}</h1>
    <p class="muted m-0 max-w-[32ch]">{{ store.t.reportSavedBody }}</p>
    <Card v-if="last" class="w-full text-left">
      <div class="font-bold">{{ last.type }} — {{ last.severity }}</div>
      <div v-if="last.note" class="muted">“{{ last.note }}”</div>
      <div class="muted">{{ last.location }}</div>
    </Card>
    <Pill tone="warn">{{ store.t.waitingCouncil }}</Pill>
  </div>
  <ActionButton variant="primary" block @click="router.push('/')">{{ store.t.backHome }}</ActionButton>
  <ActionButton block @click="router.push('/report')">{{ store.t.anotherReport }}</ActionButton>
</template>
