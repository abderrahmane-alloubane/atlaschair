<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { services } from "../../data/services";
import SectionHeading from "../ui/SectionHeading.vue";
import ServiceCard from "../ui/ServiceCard.vue";

const { t } = useI18n();
</script>

<template>
  <section id="services" data-section="services" class="bg-cream py-24">
    <div class="container-site">
      <SectionHeading
        :eyebrow="t('services.eyebrow')"
        :title="t('services.title')"
        :intro="t('services.intro')"
      />

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCard v-for="(service, index) in services" :key="service.id" :service="service" :index="index" />
      </div>
    </div>
  </section>
</template>
