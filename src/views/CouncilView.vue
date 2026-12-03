<!-- views/CouncilView.vue — full replacement -->
<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import { localized } from '../data/i18n'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Icon from '../components/ui/Icon.vue'
import Pill from '../components/ui/Pill.vue'
const store = useAppStore()
const router = useRouter()
</script>
<template>
  <h1 class="view-title">{{ store.t.councilTitle }}</h1>
  <p class="muted m-0">{{ store.t.councilBody }}</p>
  <Card v-for="p in store.councilPosts" :key="p.id" :class="p.source === 'council' ? 'border-ok' : (p.done ? 'border-ok opacity-70' : 'border-2 border-warn')">
    <template v-if="p.source === 'council'">
      <div class="flex items-center gap-2.5 text-[16px] font-bold">
        <Icon name="shield" :size="18" class="text-info" />
        <span>{{ localized(store.shelters[p.landmarkIndex], 'name', store.lang) }}</span>
      </div>
      <div class="mt-1"><Pill :tone="p.status === 'open' ? 'ok' : 'danger'">{{ p.status === 'open' ? store.t.open : store.t.full }}</Pill></div>
      <div class="muted mt-1">{{ store.t.capacity }}: {{ p.pct }}%</div>
    </template>
    <template v-else>
      <div class="flex items-center gap-2.5 text-[16px] font-bold">
        <span class="text-[20px]" aria-hidden="true">{{ p.emoji }}</span>
        <span>{{ localized(p, 'title', store.lang) }}</span>
      </div>
      <div v-if="!p.done" class="muted mt-2">“{{ localized(p, 'quote', store.lang) }}”</div>
      <div v-if="p.done" class="mt-2"><Pill tone="ok">✅ {{ store.t.confirmed }}</Pill></div>
      <ActionButton v-else variant="primary" block class="mt-2.5" @click="store.confirmCouncilPost(p.id)">{{ store.t.confirmMark }}</ActionButton>
    </template>
  </Card>
  <ActionButton variant="primary" block @click="router.push('/council/post')">{{ store.t.postUpdate }}</ActionButton>
</template>