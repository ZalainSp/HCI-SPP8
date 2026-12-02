<script setup>
defineProps({ tag: { type: String, default: 'div' }, padding: { type: String, default: 'p-[14px]' } })
</script>
<template>
  <component :is="tag" class="surface" :class="padding"><slot /></component>
</template>
