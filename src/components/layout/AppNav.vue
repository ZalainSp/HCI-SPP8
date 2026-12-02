<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../stores/appStore'

const route = useRoute()
const store = useAppStore()
const items = computed(() => [
  { to: '/', name: 'home', emoji: '🏠', label: store.t.home },
  { to: '/map', name: 'map', emoji: '🗺️', label: store.t.map },
  { to: '/alerts', name: 'alerts', emoji: '🔔', label: store.t.alerts },
  { to: '/past', name: 'past', emoji: '📊', label: store.t.past },
])
</script>

<template>
  <nav class="flex border-t border-line bg-bg" aria-label="Primary">
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="item.to"
      class="flex min-h-[60px] flex-1 flex-col items-center justify-center gap-0.5 pb-[calc(6px+env(safe-area-inset-bottom,0px))] pt-1.5 text-[11px] font-semibold"
      :class="route.meta.nav === item.name ? 'text-acc' : 'text-mute'"
      :aria-current="route.meta.nav === item.name ? 'page' : undefined"
    >
      <span class="text-[20px] leading-none" aria-hidden="true">{{ item.emoji }}</span>
      <span>{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>
