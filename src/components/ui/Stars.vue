<script setup lang="ts">
withDefaults(defineProps<{ count?: number }>(), { count: 5 });
</script>

<template>
  <span class="text-[18px] font-bold leading-6 tracking-[0.08em] text-copper" aria-label="5 out of 5 stars">
    {{ "★".repeat(count) }}
  </span>
</template>
