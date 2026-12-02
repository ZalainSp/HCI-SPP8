<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../stores/appStore'
import Icon from '../ui/Icon.vue'

const route = useRoute()
const store = useAppStore()
const items = computed(() => [
  { to: '/', name: 'home', icon: 'home', label: store.t.home },
  { to: '/map', name: 'map', icon: 'map', label: store.t.map },
  { to: '/alerts', name: 'alerts', icon: 'bell', label: store.t.alerts },
  { to: '/past', name: 'past', icon: 'chart', label: store.t.past },
])
</script>

<template>
  <nav class="flex border-t border-line bg-card" aria-label="Primary">
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="item.to"
      class="flex flex-1 flex-col items-center gap-[3px] px-0 pb-[calc(9px+env(safe-area-inset-bottom,0px))] pt-[9px] text-[11px] font-bold"
      :class="route.meta.nav === item.name ? 'text-acc2' : 'text-mute'"
      :aria-current="route.meta.nav === item.name ? 'page' : undefined"
    >
      <Icon :name="item.icon" :size="22" :stroke="route.meta.nav === item.name ? 2.4 : 2" />
      <span>{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>
