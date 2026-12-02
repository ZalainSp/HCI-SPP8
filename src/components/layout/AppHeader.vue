<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../../stores/appStore'
import Icon from '../ui/Icon.vue'

const route = useRoute()
const router = useRouter()
const store = useAppStore()
const backTo = computed(() => route.meta.back)
</script>

<template>
  <header class="sticky top-0 z-10 flex items-center justify-between gap-2.5 border-b border-line bg-card px-[18px] py-4">
    <div class="min-w-0">
      <button v-if="backTo" type="button" class="inline-flex items-center gap-1.5 font-bold text-ink" @click="router.push(backTo)">
        <Icon name="back" :size="20" />
        <span>{{ store.t.back }}</span>
      </button>
      <RouterLink v-else to="/" class="text-[21px] font-extrabold tracking-[-0.02em] text-acc">RIFT</RouterLink>
    </div>
    <div class="flex items-center gap-2">
      <button
        v-if="!backTo"
        type="button"
        class="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line px-3 py-1.5 text-[13px] font-bold"
        :aria-label="store.lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'"
        @click="store.toggleLang()"
      >
        <Icon name="globe" :size="16" />
        <span>{{ store.lang === 'en' ? 'EN' : 'ES' }}</span>
      </button>
      <RouterLink v-if="!backTo" to="/council" class="text-[13px] font-bold text-info">Council ▸</RouterLink>
    </div>
  </header>
</template>
