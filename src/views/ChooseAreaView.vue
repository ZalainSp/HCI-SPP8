<script setup>
import { computed, nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import Icon from '../components/ui/Icon.vue'
import Pill from '../components/ui/Pill.vue'

const store = useAppStore()
const router = useRouter()
const input = ref(null)
const list = computed(() => store.filteredAreas)
function onInput(e) {
  const pos = e.target.selectionStart
  store.search = e.target.value
  nextTick(() => { if (input.value) { input.value.focus(); input.value.setSelectionRange(pos, pos) } })
}
function choose(name) { store.selectArea(name); router.push('/') }
function statusTone(s) { return s === 'safe' ? 'ok' : s === 'warn' ? 'warn' : 'danger' }
function statusLabel(s) { return s === 'safe' ? store.t.statusSafe : s === 'warn' ? store.t.statusWarn : store.t.statusDanger }
</script>

<template>
  <h1 class="view-title">{{ store.t.chooseArea }}</h1>
  <label class="sr-only" for="area-search">{{ store.t.chooseArea }}</label>
  <input id="area-search" ref="input" :value="store.search" :placeholder="store.t.searchPlaceholder" class="min-h-[54px] w-full rounded-[14px] border-[1.5px] border-line bg-card px-[14px] text-[16px] text-ink placeholder:text-mute" @input="onInput">
  <div class="flex flex-col gap-2.5">
    <button v-for="name in list" :key="name" type="button" class="surface flex min-h-[54px] w-full items-center justify-between px-[14px] text-left font-bold" :class="name === store.area ? 'border-2 border-acc' : ''" @click="choose(name)">
      <span class="inline-flex items-center gap-2"><Icon name="pin" :size="18" class="text-acc" /> {{ name }}</span>
      <Pill :tone="statusTone(store.areas[name].status)">{{ statusLabel(store.areas[name].status) }}</Pill>
    </button>
    <p v-if="!list.length" class="muted">{{ store.t.noMatches }}</p>
  </div>
  <p class="muted">{{ store.t.areaHint }}</p>
</template>
