<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import { localized } from '../data/i18n'
import ActionButton from '../components/ui/ActionButton.vue'
import Card from '../components/ui/Card.vue'
import Icon from '../components/ui/Icon.vue'

const store = useAppStore()
const router = useRouter()

const lastPost = computed(() => store.councilPosts.find((p) => p.source === 'council'))
const severityEmoji = { safe: '✅', warn: '⚠️', danger: '⛔' }
</script>

<template>
  <div class="flex flex-1 flex-col items-center justify-center gap-3 text-center">
    <div class="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-ok text-white">
      <Icon name="check" :size="32" :stroke="3" />
    </div>
    <h1 class="view-title">{{ store.t.updateSentTitle }}</h1>
    <p class="muted m-0 max-w-[32ch]">{{ store.t.updateSentBody }}</p>
    <Card v-if="lastPost" class="w-full text-left">
      <div class="flex items-center gap-2 text-[16px] font-bold">
        <span aria-hidden="true">{{ severityEmoji[lastPost.severity] }}</span>
        <span>{{ store.t[lastPost.severity][0] }}</span>
      </div>
      <div class="muted mt-1">
        {{ localized(store.shelters[lastPost.landmarkIndex], 'name', store.lang) }} ·
        {{ lastPost.status === 'open' ? store.t.open : store.t.full }}
      </div>
    </Card>
  </div>
  <ActionButton variant="primary" block @click="router.push('/council')">{{ store.t.backToBoard }}</ActionButton>
</template>