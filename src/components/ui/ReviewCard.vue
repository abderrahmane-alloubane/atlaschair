<script setup lang="ts">
import type { Review } from "../../types";

// Placeholder: stars, quote, name, meta, avatar.
defineProps<{ review: Review }>();
</script>

<template>
  <article :data-id="review.id" data-placeholder="review-card" />
</template>
