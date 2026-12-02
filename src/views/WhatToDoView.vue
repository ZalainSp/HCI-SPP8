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
  <div class="rounded-[14px] bg-danger p-3.5 text-center font-extrabold text-white">⚠ {{ store.t.dangerLeave }}</div>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.doThese }}</h1>
  <Card v-for="item in items" :key="item.key" class="flex items-center gap-3">
    <span class="text-[22px]" aria-hidden="true">{{ item.icon }}</span>
    <span class="font-bold">{{ store.t[item.key] }}</span>
  </Card>
  <ActionButton variant="primary" block @click="router.push('/route')">{{ store.t.showSafeRoute }}</ActionButton>
</template>
