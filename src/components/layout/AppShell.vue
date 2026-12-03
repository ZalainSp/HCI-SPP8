<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../stores/appStore'
import AppHeader from './AppHeader.vue'
import AppNav from './AppNav.vue'

const route = useRoute()
const store = useAppStore()
// Phone only: the bottom tab bar still shows on the four main tabs and nowhere else.
// On tablet/desktop (md and up) the nav is a sidebar and is always visible.
const showNav = computed(() => !route.meta.hideNav && ['home', 'map', 'alerts', 'past'].includes(route.meta.nav))
const showCouncilStrip = computed(() => route.name === 'council')
</script>

<template>
  <!--
    Breakpoints:
      < 640px   phone, full screen (unchanged)
      640–767px phone mockup frame (unchanged)
      md  768px+  tablet: no frame, left nav rail + centered content column
      lg 1024px+  desktop: nav rail widens into a full sidebar
  -->
  <div class="flex min-h-[100dvh] justify-center bg-map sm:items-center sm:p-6 md:items-stretch md:bg-bg md:p-0">
    <div class="relative flex h-[100dvh] w-full max-w-shell flex-col overflow-hidden bg-bg max-[430px]:max-w-none sm:h-[799px] sm:max-h-[calc(100dvh-48px)] sm:rounded-frame sm:border sm:border-line sm:shadow-shell md:h-[100dvh] md:max-h-none md:max-w-none md:flex-row md:rounded-none md:border-0 md:shadow-none">
      <div class="flex min-h-0 min-w-0 flex-1 flex-col">
        <AppHeader />
        <div v-if="showCouncilStrip" class="border-b border-line bg-infol" role="status">
          <div class="flex items-center gap-2 px-4 py-2 text-[12px] font-semibold text-info md:mx-auto md:w-full md:max-w-2xl md:px-8">
            <span aria-hidden="true">🏛️</span>
            <span>{{ store.t.councilStrip }}</span>
          </div>
        </div>
        <main class="min-h-0 flex-1 overflow-y-auto">
          <!-- Content column. Widen md:max-w-2xl to lg:max-w-5xl once the views have two-column layouts. -->
          <div class="flex min-h-full flex-col gap-[14px] px-4 py-[14px] animate-[fade_.22s_ease] md:mx-auto md:w-full md:max-w-2xl md:gap-4 md:px-8 md:py-6">
            <slot />
          </div>
        </main>
      </div>
      <!-- Phone: bottom tab bar on main tabs only. Tablet/desktop: sidebar, always shown. -->
      <AppNav :class="showNav ? '' : 'max-md:hidden'" />
    </div>
  </div>
</template>