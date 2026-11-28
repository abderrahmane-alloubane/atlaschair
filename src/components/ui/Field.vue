<script setup lang="ts">
defineProps<{
  id: string;
  label: string;
  placeholder?: string;
  type?: string;
  options?: { value: string; label: string }[];
  multiline?: boolean;
  rows?: number;
  required?: boolean;
}>();

const model = defineModel<string>();
</script>

<template>
  <div class="w-full">
    <label :for="id" class="mb-2 block text-[11px] font-semibold leading-[18px] text-muted">
      {{ label }}
    </label>

    <textarea
      v-if="multiline"
      :id="id"
      v-model="model"
      :placeholder="placeholder"
      :rows="rows ?? 4"
      :required="required"
      class="field-input h-auto min-h-[100px] resize-y py-3"
    />

    <select
      v-else-if="options"
      :id="id"
      v-model="model"
      :required="required"
      class="field-input cursor-pointer"
      :class="{ 'text-taupe': !model }"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>

    <input
      v-else
      :id="id"
      v-model="model"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      :required="required"
      class="field-input"
    />
  </div>
</template>
