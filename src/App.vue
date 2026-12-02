<script setup>
import { watchEffect } from 'vue'
import { RouterView } from 'vue-router'
import { useAppStore } from './stores/appStore'
import AppShell from './components/layout/AppShell.vue'

const store = useAppStore()
watchEffect(() => {
  document.documentElement.lang = store.lang
})
</script>

<template>
  <AppShell>
    <RouterView />
  </AppShell>
</template>
