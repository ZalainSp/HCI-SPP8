<script setup>
defineProps({ tone: { type: String, default: 'neutral' } })
const tones = {
  neutral: 'bg-wire text-ink',
  ok: 'bg-ok text-white',
  warn: 'bg-warn text-white',
  danger: 'bg-danger text-white',
  info: 'bg-info text-white',
}
</script>
<template>
  <span class="inline-flex items-center gap-1 rounded-full px-[11px] py-1 text-xs font-extrabold" :class="tones[tone] || tones.neutral"><slot /></span>
</template>
