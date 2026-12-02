<script setup>
defineProps({ tone: { type: String, default: 'neutral' } })
const tones = {
  neutral: 'bg-wire text-ink',
  ok: 'bg-ok text-white',
  warn: 'bg-warn text-[#2a1d00]',
  danger: 'bg-danger text-white',
  info: 'bg-info text-white',
}
</script>
<template>
  <span class="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-[10px] py-1 text-[12px] font-bold leading-none" :class="tones[tone] || tones.neutral"><slot /></span>
</template>
