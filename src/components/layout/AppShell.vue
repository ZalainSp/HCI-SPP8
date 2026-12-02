<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './AppHeader.vue'
import AppNav from './AppNav.vue'
import StatusStrip from './StatusStrip.vue'

const route = useRoute()
const showNav = computed(() => !route.meta.hideNav && ['home', 'map', 'alerts', 'past'].includes(route.meta.nav))
const showStrip = computed(() => ['home', 'what-to-do', 'shelters', 'route', 'past', 'map', 'alerts'].includes(route.name))
</script>

<template>
  <div class="mx-auto flex min-h-screen max-w-shell flex-col bg-card shadow-card">
    <AppHeader />
    <StatusStrip v-if="showStrip" />
    <main class="flex flex-1 flex-col gap-3.5 p-[18px] animate-[fade_.22s_ease]">
      <slot />
    </main>
    <AppNav v-if="showNav" />
  </div>
</template>
