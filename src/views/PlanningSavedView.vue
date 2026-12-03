<!-- views/PlanningSavedView.vue -->
<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Icon from '../components/ui/Icon.vue'
const store = useAppStore()
const router = useRouter()
</script>
<template>
  <div class="flex flex-1 flex-col items-center justify-center gap-3 text-center">
    <div class="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-ok text-white">
      <Icon name="check" :size="32" :stroke="3" />
    </div>
    <h1 class="view-title">{{ store.t.planSavedTitle }}</h1>
    <p class="muted m-0 max-w-[32ch]">{{ store.t.planSavedBody }}</p>
  </div>
  <ActionButton variant="primary" block @click="router.push('/past')">{{ store.t.donePast }}</ActionButton>
</template>