<script setup lang="ts">
// Placeholder: label + input / select / textarea for the booking form.
withDefaults(
  defineProps<{
    name: string;
    label: string;
    type?: "text" | "date" | "time" | "select" | "textarea";
  }>(),
  { type: "text" },
);
</script>

<template>
  <div :data-field="name" :data-type="type" data-placeholder="field" />
</template>
