<script setup>
import SectionHeading from './SectionHeading.vue'
import FadeInOnScroll from './FadeInOnScroll.vue'

const pillars = [
  {
    title: 'Banknote Printing Technology',
    icon: '💰',
    desc: 'Kepercayaan terhadap nilai dan keaslian mata uang sangat penting untuk perdagangan. Dengan pengalaman melayani bank sentral dalam negeri dan luar negeri, PERURI semakin andal dalam menentukan kualitas bahan dan proses pencetakan untuk menjaga integritas uang. Kami juga mengutamakan teknologi fitur keamanan untuk menghindari ancaman pemalsuan.',
  },
  {
    title: 'Security Printing Technology',
    icon: '🛡️',
    desc: 'Di tengah ancaman penyalahgunaan dokumen, perlindungan terhadap aset dan identitas menjadi prioritas utama. Solusi cetak PERURI dirancang untuk memberikan perlindungan maksimal pada sertifikat dan dokumen berharga lainnya. Inovasi kami menjaga kedaulatan aset dan identitas mengantarkan reputasi kami melayani mitra pemerintah, bisnis, dan publik.',
  },
  {
    title: 'Digital Security Technology',
    icon: '🔐',
    desc: 'Kedaulatan digital sangat krusial di tengah kemajuan teknologi. Berpengalaman dalam menjamin keaslian dokumen berharga, PERURI terus berinovasi mengembangkan teknologi yang memastikan mitra dapat mengontrol infrastruktur dan data sensitif. Pengalaman kami menciptakan lingkungan digital yang lebih aman dan tepercaya telah banyak diaplikasikan di pemerintahan, bisnis, dan publik.',
  },
  {
    title: 'Government Technology',
    icon: '🏛️',
    desc: 'Layanan publik digital adalah kunci untuk transformasi tata kelola pemerintahan yang lebih efisien dan responsif. Dalam upaya mendorong percepatan transformasi digital, PERURI dipercaya pemerintah sebagai pengelola dan digital factory bagi INA Digital untuk mempersiapkan infrastruktur layanan yang memberikan kemudahan akses bagi warga negara.',
  },
]
</script>

<template>
  <section id="pillars" class="py-20 md:py-28 lg:py-32 bg-peruri-gray">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Pilar Bisnis"
        subtitle="Empat pilar utama yang menjadi fondasi inovasi dan layanan PERURI untuk negeri."
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
        <FadeInOnScroll v-for="pillar in pillars" :key="pillar.title">
          <div class="p-8 rounded-2xl bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
            <div class="text-4xl mb-4">{{ pillar.icon }}</div>
            <h3 class="text-lg font-semibold font-display text-peruri-navy-dark mb-3 leading-snug">
              {{ pillar.title }}
            </h3>
            <p class="text-gray-600 text-sm leading-relaxed flex-1">
              {{ pillar.desc }}
            </p>
            <div class="mt-6 pt-4 border-t border-gray-100">
              <a href="#pillars" class="inline-flex items-center gap-1 text-sm font-semibold text-peruri-gold hover:text-peruri-gold-dark transition-colors duration-200">
                Lihat Solusi Kami
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </div>
  </section>
</template>
