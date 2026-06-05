<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  href: { type: String, default: '' },
})
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href || undefined"
    :class="[
      'inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 cursor-pointer',
      variant === 'primary'
        ? 'bg-peruri-gold text-white hover:brightness-110 shadow-md shadow-peruri-gold/25'
        : 'border-2 border-peruri-gold text-peruri-gold hover:bg-peruri-gold hover:text-white'
    ]"
  >
    <slot />
  </component>
</template>
