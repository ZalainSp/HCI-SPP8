<script setup>
const props = defineProps({
  active: Boolean,
  tag: { type: String, default: 'button' },
  tone: { type: String, default: 'default' },
})

const tones = {
  default: { active: 'border-2 border-acc bg-dangerl text-acc', idle: 'border-line bg-card text-ink' },
  ok: { active: 'border-2 border-ok bg-ok text-white', idle: 'border-ok/50 bg-card text-ok' },
  warn: { active: 'border-2 border-warn bg-warn text-white', idle: 'border-warn/50 bg-card text-warn' },
  danger: { active: 'border-2 border-danger bg-danger text-white', idle: 'border-danger/50 bg-card text-danger' },
}
</script>
<template>
  <component
    :is="tag"
    :type="tag === 'button' ? 'button' : undefined"
    :aria-pressed="tag === 'button' ? active : undefined"
    class="inline-flex items-center justify-center rounded-full border-[1.5px] px-[15px] py-[9px] font-bold transition-transform active:scale-[.96]"
    :class="(tones[tone] || tones.default)[active ? 'active' : 'idle']"
  >
    <slot />
  </component>
</template>
