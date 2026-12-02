<script setup>
defineProps({
  variant: { type: String, default: 'secondary' },
  block: Boolean,
  type: { type: String, default: 'button' },
})
const variants = {
  primary: 'bg-acc border-acc text-white',
  secondary: 'bg-card border-ink text-ink',
  danger: 'bg-danger border-danger text-white',
}
</script>
<template>
  <button :type="type" class="inline-flex min-h-[54px] items-center justify-center gap-1 rounded-[14px] border-[1.5px] px-2 text-center text-[17px] font-bold leading-none transition-transform active:scale-[.97] disabled:opacity-50" :class="[variants[variant] || variants.secondary, block ? 'w-full' : 'flex-1']">
    <slot />
  </button>
</template>
