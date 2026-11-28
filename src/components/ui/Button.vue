<script setup lang="ts">
// Placeholder: primary (copper), whatsapp (green), outline, link.
withDefaults(
  defineProps<{
    variant?: "primary" | "whatsapp" | "outline" | "link";
    href?: string;
  }>(),
  { variant: "primary" },
);
</script>

<template>
  <button :data-variant="variant" data-placeholder="button"><slot /></button>
</template>
