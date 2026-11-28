<script setup lang="ts">
import MobileWhatsAppButton from "./components/layout/MobileWhatsAppButton.vue";
import Header from "./components/layout/Header.vue";
import Footer from "./components/layout/Footer.vue";
import Hero from "./components/sections/Hero.vue";
import Services from "./components/sections/Services.vue";
import Gallery from "./components/sections/Gallery.vue";
import Reviews from "./components/sections/Reviews.vue";
import HoursLocation from "./components/sections/HoursLocation.vue";
import BookingForm from "./components/sections/BookingForm.vue";
import ZelligeDivider from "./components/ui/ZelligeDivider.vue";
</script>

<!-- Single-page composition, in the same order as the Penpot board. -->
<template>
  <Header />
  <main data-section="main">
    <Hero />
    <Services />
    <Gallery />
    <Reviews />
    <HoursLocation />
    <ZelligeDivider />
    <BookingForm />
  </main>
  <Footer />
  <MobileWhatsAppButton />
</template>
