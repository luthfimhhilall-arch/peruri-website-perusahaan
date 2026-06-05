<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const links = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Tentang Kami', href: '#profile' },
  { label: 'Sejarah', href: '#history' },
  { label: 'Visi & Misi', href: '#vision' },
  { label: 'Pilar Bisnis', href: '#pillars' },
  { label: 'Hubungi Kami', href: '#contact' },
]

let scrollHandler

onMounted(() => {
  scrollHandler = () => {
    isScrolled.value = window.scrollY > 60
  }
  window.addEventListener('scroll', scrollHandler)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scrollHandler)
})

function closeMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-peruri-navy/95 backdrop-blur-md shadow-lg shadow-black/20 py-3'
        : 'bg-transparent py-5'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <a href="#hero" class="flex items-center gap-2" @click="closeMenu">
        <span class="text-2xl font-extrabold font-display text-peruri-gold tracking-tight">
          PERURI
        </span>
      </a>

      <div class="hidden lg:flex items-center gap-8">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm font-medium text-white/80 hover:text-peruri-gold transition-colors duration-200"
        >
          {{ link.label }}
        </a>
      </div>

      <button
        class="lg:hidden p-2 text-white"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
        aria-label="Toggle menu"
      >
        <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-if="isMobileMenuOpen" class="lg:hidden bg-peruri-navy/98 backdrop-blur-md border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-2">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            @click="closeMenu"
            class="block py-3 px-4 text-white/80 hover:text-peruri-gold hover:bg-white/5 rounded-lg transition-colors duration-200"
          >
            {{ link.label }}
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>
