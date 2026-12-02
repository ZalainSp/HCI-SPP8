<script setup>
import { useAppStore } from '../stores/appStore'
import { localized } from '../data/i18n'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
</script>
<template>
  <h1 class="view-title">{{ store.t.councilTitle }}</h1>
  <p class="muted m-0">{{ store.t.councilBody }}</p>
  <Card v-for="p in store.councilPosts" :key="p.id" :class="p.done ? 'border-ok opacity-70' : 'border-2 border-warn'">
    <div class="flex items-center gap-2.5 text-[16px] font-bold">
      <span class="text-[20px]" aria-hidden="true">{{ p.emoji }}</span>
      <span>{{ localized(p, 'title', store.lang) }}</span>
    </div>
    <div v-if="!p.done" class="muted mt-2">“{{ localized(p, 'quote', store.lang) }}”</div>
    <div v-if="p.done" class="mt-2"><Pill tone="ok">✅ {{ store.t.confirmed }}</Pill></div>
    <ActionButton v-else variant="primary" block class="mt-2.5" @click="store.confirmCouncilPost(p.id)">{{ store.t.confirmMark }}</ActionButton>
  </Card>
</template>
