<script setup>
import AppLayout from '../Layouts/AppLayout.vue'
import Navbar from '../Components/Navbar.vue'
import HeroSection from '../Components/HeroSection.vue'
import ProfileSection from '../Components/ProfileSection.vue'
import HistorySection from '../Components/HistorySection.vue'
import VisionMissionSection from '../Components/VisionMissionSection.vue'
import BusinessPillarsSection from '../Components/BusinessPillarsSection.vue'
import ContactSection from '../Components/ContactSection.vue'
import Footer from '../Components/Footer.vue'
</script>

<template>
  <AppLayout>
    <Navbar />
    <HeroSection />
    <ProfileSection />
    <HistorySection />
    <VisionMissionSection />
    <BusinessPillarsSection />
    <ContactSection />
    <Footer />
  </AppLayout>
</template>
