<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { reviews } from "../../data/reviews";
import SectionHeading from "../ui/SectionHeading.vue";
import ReviewCard from "../ui/ReviewCard.vue";
import ZelligeDivider from "../ui/ZelligeDivider.vue";

const { t } = useI18n();
</script>

<template>
  <section id="reviews" data-section="reviews" class="relative bg-ink py-24">
    <ZelligeDivider class="absolute inset-x-0 top-0" />
    <div class="container-site">
      <SectionHeading
        :eyebrow="t('reviews.eyebrow')"
        :title="t('reviews.title')"
        light
      />

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ReviewCard v-for="review in reviews" :key="review.id" :review="review" />
      </div>
    </div>
  </section>
</template>
