<script setup>
import { ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import FadeInOnScroll from './FadeInOnScroll.vue'

const activeTab = ref('vision')

const tabs = [
  { key: 'vision', label: 'Visi' },
  { key: 'mission', label: 'Misi' },
  { key: 'akhlak', label: 'Nilai AKHLAK' },
]

const missions = [
  'Menyediakan produk dan layanan cetakan keamanan berkualitas tinggi.',
  'Mengembangkan solusi keamanan digital terintegrasi.',
  'Mendukung kebijakan pemerintah dalam pengamanan dokumen negara.',
  'Meningkatkan nilai pemangku kepentingan secara berkelanjutan.',
]

const akhlakValues = [
  { letter: 'A', title: 'Amanah', desc: 'Memegang teguh kepercayaan yang diberikan.' },
  { letter: 'K', title: 'Kompeten', desc: 'Terus belajar dan mengembangkan kapabilitas.' },
  { letter: 'H', title: 'Harmonis', desc: 'Saling peduli dan menghargai perbedaan.' },
  { letter: 'L', title: 'Loyal', desc: 'Berdedikasi dan mengutamakan kepentingan bangsa dan negara.' },
  { letter: 'A', title: 'Adaptif', desc: 'Terus berinovasi dan antusias dalam menggerakkan perubahan.' },
  { letter: 'K', title: 'Kolaboratif', desc: 'Membangun kerja sama yang sinergis.' },
]
</script>

<template>
  <section id="vision" class="py-20 md:py-28 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Visi, Misi &amp; Nilai"
        subtitle="Landasan fundamental yang memandu setiap langkah PERURI dalam melayani negeri."
      />

      <div class="flex justify-center gap-4 mb-12 flex-wrap">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          @click="activeTab = tab.key"
          :class="[
            'px-6 py-2.5 rounded-full font-semibold font-display transition-all duration-200',
            activeTab === tab.key
              ? 'bg-peruri-gold text-white shadow-md shadow-peruri-gold/25'
              : 'bg-peruri-gray text-gray-600 hover:bg-gray-200'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>

      <FadeInOnScroll v-if="activeTab === 'vision'">
        <div class="max-w-3xl mx-auto text-center">
          <div class="p-10 rounded-2xl bg-peruri-gray border border-peruri-gold/20">
            <p class="text-xl md:text-2xl text-peruri-navy-dark font-display font-semibold leading-relaxed">
              "Menjadi perusahaan teknologi keamanan tinggi kelas dunia yang terpercaya."
            </p>
          </div>
        </div>
      </FadeInOnScroll>

      <FadeInOnScroll v-if="activeTab === 'mission'">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div
            v-for="(item, idx) in missions"
            :key="idx"
            class="flex items-start gap-4 p-6 rounded-xl bg-peruri-gray hover:shadow-md transition-all duration-300"
          >
            <div class="w-8 h-8 rounded-full bg-peruri-gold text-white flex items-center justify-center font-bold flex-shrink-0">
              {{ idx + 1 }}
            </div>
            <p class="text-gray-700">{{ item }}</p>
          </div>
        </div>
      </FadeInOnScroll>

      <FadeInOnScroll v-if="activeTab === 'akhlak'">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div
            v-for="item in akhlakValues"
            :key="item.letter + item.title"
            class="p-6 rounded-xl bg-peruri-gray hover:shadow-md transition-all duration-300 text-center"
          >
            <div class="w-12 h-12 mx-auto rounded-full bg-peruri-navy text-peruri-gold flex items-center justify-center text-xl font-extrabold font-display mb-4">
              {{ item.letter }}
            </div>
            <h4 class="font-semibold font-display text-peruri-navy-dark text-lg mb-2">{{ item.title }}</h4>
            <p class="text-gray-600 text-sm">{{ item.desc }}</p>
          </div>
        </div>
      </FadeInOnScroll>
    </div>
  </section>
</template>
