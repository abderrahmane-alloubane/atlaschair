<script setup lang="ts">
// Placeholder: eyebrow + serif heading, LTR/RTL aware.
defineProps<{
  eyebrow?: string;
  title?: string;
  align?: "left" | "right";
}>();
</script>

<template>
  <div
    data-placeholder="section-heading"
    :data-align="align"
    :data-eyebrow="eyebrow"
    :data-title="title"
  />
</template>
