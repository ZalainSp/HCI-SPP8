<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
const store = useAppStore()
const router = useRouter()
const items = [
  { icon: '⛰️', key: 'a1' },
  { icon: '📄', key: 'a2' },
  { icon: '👨‍👩‍👧', key: 'a3' },
  { icon: '🏠', key: 'a4' },
]
</script>
<template>
  <div class="flex min-h-[54px] items-center justify-center rounded-[14px] bg-danger px-4 text-center text-[17px] font-bold text-white" role="alert">⛔ {{ store.t.dangerLeave }}</div>
  <h1 class="view-title">{{ store.t.doThese }}</h1>
  <Card v-for="item in items" :key="item.key" class="flex min-h-[54px] items-center gap-3">
    <span class="text-[22px]" aria-hidden="true">{{ item.icon }}</span>
    <span class="text-[16px] font-bold">{{ store.t[item.key] }}</span>
  </Card>
  <ActionButton variant="primary" block @click="router.push('/route')">{{ store.t.showSafeRoute }}</ActionButton>
</template>
