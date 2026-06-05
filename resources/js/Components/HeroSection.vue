<script setup>
import AppButton from './AppButton.vue'
</script>

<template>
  <section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-peruri-navy">
    <div class="absolute inset-0 bg-gradient-to-br from-peruri-navy-dark via-peruri-navy to-peruri-navy-light opacity-90" />
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(200,150,62,0.15),transparent_60%)]" />

    <div class="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
      <p class="text-peruri-gold text-lg md:text-xl font-medium tracking-widest uppercase mb-6">
        Percetakan Uang Republik Indonesia
      </p>
      <h1 class="text-5xl md:text-6xl lg:text-7xl font-extrabold font-display text-white mb-6 leading-tight">
        Inovasi untuk<br />Kemajuan Berdaulat
      </h1>
      <p class="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
        Lebih dari 54 tahun membangun kepercayaan publik dengan teknologi keamanan tingkat tinggi.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <AppButton variant="primary" href="#profile">
          Kenali Kami Lebih Dekat
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
        </AppButton>
        <a href="#profile" class="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white/80 hover:text-white transition-colors duration-200">
          Lebih Lanjut
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </a>
      </div>
    </div>

    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
    </div>
  </section>
</template>
