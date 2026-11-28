<script setup lang="ts">
// Placeholder: five-star rating row.
withDefaults(defineProps<{ value?: number }>(), { value: 5 });
</script>

<template>
  <span :data-value="value" aria-hidden="true" data-placeholder="stars" />
</template>
