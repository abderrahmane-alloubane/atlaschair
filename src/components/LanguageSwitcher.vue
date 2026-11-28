<script setup lang="ts">
import { useI18n } from "vue-i18n";

// Placeholder: FR / AR / EN switcher.
const { locale } = useI18n();
</script>

<template>
  <div data-placeholder="language-switcher">{{ locale }}</div>
</template>
