<script setup>
defineProps({
  variant: { type: String, default: 'secondary' },
  block: Boolean,
  type: { type: String, default: 'button' },
})
const variants = {
  primary: 'bg-acc border-acc text-white shadow-[0_6px_16px_-4px_rgba(217,72,15,.5)]',
  secondary: 'bg-card border-ink text-ink',
  danger: 'bg-danger border-danger text-white',
}
</script>
<template>
  <button :type="type" class="rounded-[13px] border-[1.5px] px-1 py-[13px] font-bold transition-transform active:scale-[.96] disabled:opacity-50" :class="[variants[variant] || variants.secondary, block ? 'w-full' : 'flex-1']">
    <slot />
  </button>
</template>
