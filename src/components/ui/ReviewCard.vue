<script setup lang="ts">
import type { Review } from "../../types";
import Stars from "./Stars.vue";

defineProps<{ review: Review }>();
</script>

<template>
  <article class="flex min-h-[244px] flex-col rounded-2xl bg-dark-2 p-6">
    <Stars />

    <p class="mt-4 text-[16px] leading-[26px] text-cream-text">
      {{ review.quote }}
    </p>

    <div class="mt-auto flex items-center gap-4 pt-6">
      <img
        :src="review.avatar"
        :alt="review.name"
        class="size-10 rounded-full object-cover"
        loading="lazy"
      />
      <div>
        <p class="text-[14px] font-semibold leading-5 text-white">{{ review.name }}</p>
        <p class="text-[12px] leading-[18px] text-stone">{{ review.meta }}</p>
      </div>
    </div>
  </article>
</template>
