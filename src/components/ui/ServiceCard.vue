<script setup lang="ts">
import type { Service } from "../../types";

// Placeholder: name, description, price (MAD), duration, "Book this" CTA.
defineProps<{ service: Service }>();
</script>

<template>
  <article :data-id="service.id" data-placeholder="service-card" />
</template>
