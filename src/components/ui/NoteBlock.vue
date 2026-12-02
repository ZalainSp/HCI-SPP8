<script setup>
defineProps({ tone: { type: String, default: 'info' } })
const tones = {
  info: 'border-info bg-infol text-ink',
  danger: 'border-danger bg-dangerl text-ink',
  warn: 'border-warn bg-warnl text-ink',
}
</script>
<template>
  <div class="rounded-[14px] border-[1.5px] px-[13px] py-[11px] text-[13px] leading-snug" :class="tones[tone] || tones.info"><slot /></div>
</template>
