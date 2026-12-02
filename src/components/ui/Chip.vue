<script setup>
const props = defineProps({
  active: Boolean,
  tag: { type: String, default: 'button' },
  tone: { type: String, default: 'default' },
})

const tones = {
  default: { active: 'border-2 border-acc bg-dangerl text-acc', idle: 'border-[1.5px] border-line bg-card text-ink' },
  ok: { active: 'border-2 border-ok bg-ok text-white', idle: 'border-[1.5px] border-ok bg-card text-ok' },
  warn: { active: 'border-2 border-warn bg-warn text-[#2a1d00]', idle: 'border-[1.5px] border-warn bg-card text-[#8a6200]' },
  danger: { active: 'border-2 border-danger bg-danger text-white', idle: 'border-[1.5px] border-danger bg-card text-danger' },
}
</script>
<template>
  <component
    :is="tag"
    :type="tag === 'button' ? 'button' : undefined"
    :aria-pressed="tag === 'button' ? active : undefined"
    class="flex min-h-11 items-center justify-center p-[3.5px] align-middle transition-transform active:scale-[.97]"
  >
    <span class="flex h-[37px] w-full items-center justify-center rounded-full px-[15px] text-[14px] font-bold" :class="(tones[tone] || tones.default)[active ? 'active' : 'idle']">
      <slot />
    </span>
  </component>
</template>
