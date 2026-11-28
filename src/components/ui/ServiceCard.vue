<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { Service } from "../../types";
import { siteConfig } from "../../data/siteConfig";

const props = defineProps<{ service: Service; index: number }>();
const { t } = useI18n();

const bookHref = computed(
  () =>
    `${siteConfig.whatsapp}?text=${encodeURIComponent(
      `Hi Atlas Barber, I'd like to book: ${props.service.name} (${props.service.price}).`,
    )}`,
);
</script>

<template>
  <article
    class="flex min-h-[216px] flex-col rounded-2xl bg-paper p-6 shadow-[0_1px_0_rgba(28,25,23,0.04)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(28,25,23,0.07)]"
  >
    <span class="text-[11px] font-bold leading-[18px] text-copper">
      {{ String(index + 1).padStart(2, "0") }}
    </span>

    <h3 class="mt-2 font-display text-[25px] leading-9 text-ink">
      {{ service.name }}
    </h3>

    <p class="mt-2 max-w-[336px] text-[14px] leading-[23px] text-muted">
      {{ service.description }}
    </p>

    <div class="mt-auto flex items-end justify-between gap-3 pt-5">
      <div>
        <p class="text-[17px] font-bold leading-7 text-ink">{{ service.price }}</p>
        <p class="text-[13px] leading-5 text-taupe">{{ service.duration }}</p>
      </div>
      <a
        :href="bookHref"
        target="_blank"
        rel="noopener noreferrer"
        class="shrink-0 text-[13px] font-semibold text-copper transition-opacity hover:opacity-70"
      >
        {{ t("services.book") }}
      </a>
    </div>
  </article>
</template>
