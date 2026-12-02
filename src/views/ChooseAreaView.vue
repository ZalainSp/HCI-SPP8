<script setup>
import { computed, nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'
import Card from '../components/ui/Card.vue'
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
function statusLabel(s) { return s === 'safe' ? 'SAFE' : s === 'warn' ? 'WARNING' : 'DANGER' }
</script>

<template>
  <h1 class="m-0 text-[23px] font-bold tracking-[-0.01em]">{{ store.t.chooseArea }}</h1>
  <label class="sr-only" for="area-search">{{ store.t.chooseArea }}</label>
  <input id="area-search" ref="input" :value="store.search" :placeholder="store.t.searchPlaceholder" class="w-full rounded-xl border-[1.5px] border-line bg-bg px-[13px] py-[11px] text-base text-ink" @input="onInput">
  <div class="flex flex-col gap-2.5">
    <button v-for="name in list" :key="name" type="button" class="surface flex w-full items-center justify-between px-[14px] py-[14px] text-left font-bold" :class="name === store.area ? 'border-2 border-acc' : ''" @click="choose(name)">
      <span class="inline-flex items-center gap-2"><Icon name="pin" :size="18" class="text-acc2" /> {{ name }}</span>
      <Pill :tone="statusTone(store.areas[name].status)">{{ statusLabel(store.areas[name].status) }}</Pill>
    </button>
    <p v-if="!list.length" class="muted">{{ store.t.noMatches }}</p>
  </div>
  <p class="muted">{{ store.t.areaHint }}</p>
</template>
