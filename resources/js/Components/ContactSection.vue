<script setup>
import SectionHeading from './SectionHeading.vue'
import FadeInOnScroll from './FadeInOnScroll.vue'

const contacts = [
  {
    title: 'Kantor Pusat',
    icon: '📍',
    details: ['Jl. Palatehan No.4 Blok K-V,', 'Kebayoran Baru, Jakarta 12160'],
  },
  {
    title: 'Area Produksi',
    icon: '🏭',
    details: ['Desa Parung Mulya, Ciampel,', 'Karawang, Jawa Barat 41361'],
  },
  {
    title: 'Telepon',
    icon: '📞',
    details: ['021-7395000', 'Hotline: 1500159'],
  },
  {
    title: 'Email',
    icon: '✉️',
    details: ['contact@peruri.co.id', 'marketing@peruri.co.id'],
  },
]
</script>

<template>
  <section id="contact" class="py-20 md:py-28 lg:py-32 bg-peruri-navy">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Hubungi Kami"
        subtitle="Jalin komunikasi dengan kami untuk informasi lebih lanjut tentang layanan dan solusi PERURI."
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
        <FadeInOnScroll v-for="item in contacts" :key="item.title">
          <div class="p-8 rounded-2xl bg-peruri-navy-light border border-white/10 hover:border-peruri-gold/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center h-full">
            <div class="text-3xl mb-4">{{ item.icon }}</div>
            <h3 class="text-lg font-semibold font-display text-white mb-3">{{ item.title }}</h3>
            <p v-for="line in item.details" :key="line" class="text-white/60 text-sm leading-relaxed">
              {{ line }}
            </p>
          </div>
        </FadeInOnScroll>
      </div>
    </div>
  </section>
</template>
