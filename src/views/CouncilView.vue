<script setup>
import { useAppStore } from '../stores/appStore'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Icon from '../components/ui/Icon.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
</script>
<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.councilTitle }}</h1>
  <p class="muted m-0">{{ store.t.councilBody }}</p>
  <Card v-for="p in store.councilPosts" :key="p.id" :class="p.done ? 'border-ok opacity-70' : 'border-warn border-[1.5px]'">
    <div class="flex items-center gap-2.5 font-bold">
      <Icon :name="p.icon" :size="20" class="text-mute" />
      <span>{{ p.title }}</span>
    </div>
    <div v-if="!p.done" class="muted mt-2">“{{ p.quote }}”</div>
    <div v-if="p.done" class="mt-2"><Pill tone="ok"><Icon name="check" :size="14" :stroke="3" /> {{ store.t.confirmed }}</Pill></div>
    <ActionButton v-else variant="primary" block class="mt-2.5" @click="store.confirmCouncilPost(p.id)">{{ store.t.confirmMark }}</ActionButton>
  </Card>
</template>
