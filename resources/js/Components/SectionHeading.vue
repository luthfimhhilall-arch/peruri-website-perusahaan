<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="text-center mb-16">
    <h2 class="text-3xl md:text-4xl font-bold font-display text-peruri-navy-dark">
      {{ title }}
    </h2>
    <div class="w-16 h-1 bg-peruri-gold mx-auto mt-4 rounded-full" />
    <p v-if="subtitle" class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
      {{ subtitle }}
    </p>
  </div>
</template>
