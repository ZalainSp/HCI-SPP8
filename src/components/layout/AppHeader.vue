<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../../stores/appStore'
import Icon from '../ui/Icon.vue'

const route = useRoute()
const router = useRouter()
const store = useAppStore()
const backTo = computed(() => route.meta.back)
const isHome = computed(() => route.name === 'home')
</script>

<template>
  <header class="flex items-center justify-between gap-2 border-b border-line bg-bg px-4 pb-0.5 pt-[calc(2px+env(safe-area-inset-top,0px))]">
    <div class="flex min-w-0 items-center">
      <button v-if="backTo" type="button" class="tap-target -ml-2 gap-1.5 rounded-xl px-2 text-[15px] font-semibold text-ink" @click="router.push(backTo)">
        <Icon name="back" :size="20" />
        <span>{{ store.t.back }}</span>
      </button>
      <RouterLink v-else to="/" class="inline-flex min-h-11 items-center text-[24px] font-bold tracking-[-0.02em] text-acc">RIFT</RouterLink>
    </div>
    <div class="flex flex-none items-center gap-1">
      <span class="inline-flex h-7 items-center gap-1.5 rounded-full border-[1.5px] border-line px-2.5 text-[11px] font-semibold text-mute" :aria-label="store.t.worksOffline">
        <span class="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true"></span>
        {{ store.t.offline }}
      </span>
      <button type="button" class="tap-target rounded-full text-[12px] font-bold text-ink" :aria-label="store.lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'" @click="store.toggleLang()">
        <span class="inline-flex h-6 min-w-[45px] items-center justify-center rounded-full border-[1.5px] border-line px-2">{{ store.lang === 'en' ? 'EN' : 'ES' }}</span>
      </button>
      <RouterLink v-if="isHome" to="/council" class="tap-target rounded-xl px-1 text-[13px] font-semibold text-info">{{ store.t.council }}</RouterLink>
    </div>
  </header>
</template>
