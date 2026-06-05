<script setup>
import SectionHeading from './SectionHeading.vue'
import FadeInOnScroll from './FadeInOnScroll.vue'

const milestones = [
  { year: '1971', title: 'Pendirian PN Peruri', desc: 'Didirikan sebagai Perusahaan Negara Percetakan Uang Republik Indonesia, memulai perjalanan sebagai pencetak uang Rupiah resmi.' },
  { year: '1990', title: 'Ekspansi Security Printing', desc: 'Memperluas kapabilitas ke dokumen keamanan termasuk paspor, meterai, pita cukai, dan sertifikat berharga.' },
  { year: '2000', title: 'Modernisasi Teknologi Cetak', desc: 'Mengadopsi teknologi cetak keamanan terkini dengan fitur anti-pemalsuan canggih untuk melindungi integritas Rupiah.' },
  { year: '2010', title: 'Transformasi Digital', desc: 'Memasuki era digital dengan pengembangan e-meterai, tanda tangan digital, dan solusi identitas digital.' },
  { year: '2020', title: 'Government Technology', desc: 'Dipercaya pemerintah sebagai digital factory untuk INA Digital, mendorong percepatan transformasi layanan publik digital.' },
  { year: '2024', title: 'Perluasan Layanan Digital', desc: 'Terus berinovasi dalam solusi keamanan digital terintegrasi untuk pemerintah, bisnis, dan publik.' },
]
</script>

<template>
  <section id="history" class="py-20 md:py-28 lg:py-32 bg-peruri-gray">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Sejarah PERURI"
        subtitle="Perjalanan lebih dari lima dekade membangun kepercayaan dan kedaulatan negeri melalui teknologi keamanan."
      />

      <div class="relative mt-12">
        <div class="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-peruri-gold/30" />

        <div class="space-y-12">
          <FadeInOnScroll v-for="(item, idx) in milestones" :key="item.year">
            <div :class="[
              'relative flex items-start gap-6',
              idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            ]">
              <div class="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-peruri-gold border-4 border-peruri-gray z-10" />

              <div :class="[
                'ml-12 md:ml-0 md:w-1/2 pl-8',
                idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
              ]">
                <span class="text-2xl md:text-3xl font-extrabold font-display text-peruri-gold">{{ item.year }}</span>
                <h3 class="text-lg md:text-xl font-semibold font-display text-peruri-navy-dark mt-1">{{ item.title }}</h3>
                <p class="mt-2 text-gray-600 leading-relaxed">{{ item.desc }}</p>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </div>
  </section>
</template>
