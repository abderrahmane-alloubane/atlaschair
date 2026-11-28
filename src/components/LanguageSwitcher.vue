<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { locales, type Locale } from "../i18n";

const { locale } = useI18n();

function select(next: Locale) {
  locale.value = next;
}
</script>

<template>
  <div class="flex items-center gap-2.5" aria-label="Language">
    <button
      v-for="item in locales"
      :key="item"
      type="button"
      :lang="item"
      :aria-pressed="locale === item"
      :class="[
        'min-w-[26px] text-[13px] leading-[22px] transition-colors duration-200',
        locale === item ? 'font-bold text-copper' : 'font-medium text-taupe hover:text-ink',
      ]"
      @click="select(item)"
    >
      {{ item.toUpperCase() }}
    </button>
  </div>
</template>
