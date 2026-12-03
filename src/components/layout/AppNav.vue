<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../stores/appStore'

const route = useRoute()
const store = useAppStore()

// Which tab each route belongs to, so subpages keep their parent tab highlighted.
// The phone tab bar only shows on the main tabs; the tablet/desktop sidebar shows everywhere.
const TAB_BY_ROUTE = {
  home: 'home',
  'choose-area': 'home',
  'what-to-do': 'home',
  shelters: 'home',
  route: 'home',
  report: 'home',
  'report-saved': 'home',
  map: 'map',
  alerts: 'alerts',
  past: 'past',
  'past-peak': 'past',
  'past-summary': 'past',
  'past-saved': 'past',
  council: 'council',
  'council-post': 'council',
  'council-sent': 'council',
}
const activeTab = computed(() => TAB_BY_ROUTE[route.name] ?? route.meta.nav)

const items = computed(() => [
  { to: '/', name: 'home', emoji: '🏠', label: store.t.home },
  { to: '/map', name: 'map', emoji: '🗺️', label: store.t.map },
  { to: '/alerts', name: 'alerts', emoji: '🔔', label: store.t.alerts },
  { to: '/past', name: 'past', emoji: '📊', label: store.t.past },
  // Council is not in the phone tab bar (phones reach it from the header on Home).
  { to: '/council', name: 'council', emoji: '🏛️', label: store.t.navCouncil, desktopOnly: true },
])
</script>

<template>
  <nav
    class="flex border-t border-line bg-bg md:order-first md:w-[92px] md:flex-none md:flex-col md:gap-1 md:overflow-y-auto md:border-r md:border-t-0 md:px-2 md:py-4 lg:w-[232px] lg:px-3"
    aria-label="Primary"
  >
    <!-- Logo lives in the sidebar on tablet/desktop; the header hides its own at md and up. -->
    <RouterLink
      to="/"
      class="hidden min-h-11 items-center justify-center text-[20px] font-bold tracking-[-0.02em] text-acc md:mb-3 md:flex lg:justify-start lg:px-4 lg:text-[24px]"
    >RIFT</RouterLink>
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="item.to"
      class="flex min-h-[60px] flex-1 flex-col items-center justify-center gap-0.5 pb-[calc(6px+env(safe-area-inset-bottom,0px))] pt-1.5 text-[11px] font-semibold md:min-h-[64px] md:flex-none md:rounded-2xl md:pb-1.5 md:text-center md:leading-tight lg:min-h-[52px] lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:text-left lg:text-[15px]"
      :class="[
        item.desktopOnly ? 'max-md:hidden md:mt-auto' : '',
        activeTab === item.name ? 'text-acc md:bg-dangerl' : 'text-mute md:hover:bg-wire',
      ]"
      :aria-current="activeTab === item.name ? 'page' : undefined"
    >
      <span class="text-[20px] leading-none lg:text-[22px]" aria-hidden="true">{{ item.emoji }}</span>
      <span>{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>