<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../stores/appStore'
import AppHeader from './AppHeader.vue'
import AppNav from './AppNav.vue'

const route = useRoute()
const store = useAppStore()
const showNav = computed(() => !route.meta.hideNav && ['home', 'map', 'alerts', 'past'].includes(route.meta.nav))
const showCouncilStrip = computed(() => route.name === 'council')
</script>

<template>
  <div class="flex min-h-[100dvh] justify-center bg-map sm:items-center sm:p-6">
    <div class="relative flex h-[100dvh] w-full max-w-shell flex-col overflow-hidden bg-bg max-[430px]:max-w-none sm:h-[799px] sm:max-h-[calc(100dvh-48px)] sm:rounded-frame sm:border sm:border-line sm:shadow-shell">
      <AppHeader />
      <div v-if="showCouncilStrip" class="flex items-center gap-2 border-b border-line bg-infol px-4 py-2 text-[12px] font-semibold text-info" role="status">
        <span aria-hidden="true">🏛️</span>
        <span>{{ store.t.councilStrip }}</span>
      </div>
      <main class="min-h-0 flex-1 overflow-y-auto">
        <div class="flex min-h-full flex-col gap-[14px] px-4 py-[14px] animate-[fade_.22s_ease]">
          <slot />
        </div>
      </main>
      <AppNav v-if="showNav" />
    </div>
  </div>
</template>
