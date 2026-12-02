<script setup>
import { useAppStore } from '../../stores/appStore'
import Icon from '../ui/Icon.vue'
const store = useAppStore()
</script>

<template>
  <div class="flex items-center gap-2 bg-okl px-[18px] py-[9px] text-[13px] font-bold text-ok" role="status">
    <Icon name="check" :size="16" :stroke="2.5" />
    <span>{{ store.t.worksOffline }}</span>
  </div>
</template>
