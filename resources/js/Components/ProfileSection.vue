<script setup>
import SectionHeading from './SectionHeading.vue'
import FadeInOnScroll from './FadeInOnScroll.vue'

const stats = [
  { value: '1971', label: 'Tahun Berdiri' },
  { value: '54+', label: 'Tahun Pengalaman' },
  { value: 'BUMN', label: 'Status Perusahaan' },
]
</script>

<template>
  <section id="profile" class="py-20 md:py-28 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Tentang PERURI"
        subtitle="Inovasi bagi PERURI lebih dari sekadar mengejar kemajuan teknologi. Kami mengutamakan kemajuan berdaulat yang merupakan kebutuhan fundamental bagi semua pihak akan rasa aman."
      />

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-8">
        <FadeInOnScroll>
          <div class="space-y-6">
            <p class="text-gray-700 leading-relaxed text-lg">
              Sebagai mitra tepercaya pemerintah, PERURI berkomitmen untuk mendukung negara dalam menjalankan kedaulatannya dalam melindungi integritas mata uang, dokumen penting, serta identitas fisik dan digital.
            </p>
            <p class="text-gray-700 leading-relaxed">
              Kami memastikan setiap lapisan masyarakat dapat menjalankan kewarganegaraannya dengan aman, tanpa khawatir akan ancaman pemalsuan atau pelanggaran data. Selain itu, kami berperan dalam menjaga kepercayaan dan integritas di sektor bisnis, memastikan aset, objek, layanan, dan transaksi dilindungi oleh teknologi keamanan tingkat tinggi.
            </p>
            <p class="text-gray-700 leading-relaxed">
              Dengan semangat inovasi pada kedaulatan, kami terus bekerja untuk menciptakan lingkungan yang lebih aman dan terlindungi di semua aspek kehidupan.
            </p>
          </div>
        </FadeInOnScroll>

        <FadeInOnScroll>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="text-center p-8 rounded-2xl bg-peruri-gray hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div class="text-3xl md:text-4xl font-extrabold font-display text-peruri-navy">{{ stat.value }}</div>
              <div class="mt-2 text-sm text-gray-500 font-medium">{{ stat.label }}</div>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </div>
  </section>
</template>
