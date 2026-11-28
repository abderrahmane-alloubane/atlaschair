<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow: string;
    title: string;
    intro?: string;
    light?: boolean;
    stacked?: boolean;
  }>(),
  { light: false, stacked: false },
);
</script>

<template>
  <div
    :class="[
      stacked ? 'flex flex-col gap-6' : 'flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between',
    ]"
  >
    <div class="max-w-[760px]">
      <p class="eyebrow mb-3">{{ eyebrow }}</p>
      <h2 :class="['section-title', light && 'text-cream-text']">{{ title }}</h2>
    </div>
    <p v-if="intro" :class="['section-intro max-w-[460px] lg:pt-10', light && 'text-cream-text/65']">
      {{ intro }}
    </p>
  </div>
</template>
