<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { siteConfig } from "../../data/siteConfig";

const { t } = useI18n();
</script>

<template>
  <footer data-section="footer" class="bg-ink text-cream-text">
    <div class="container-site pb-8 pt-12">
      <div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <div class="flex items-center gap-3">
            <span
              class="flex size-8 items-center justify-center rounded-lg bg-copper font-display text-[20px] font-bold leading-none text-white"
            >
              A
            </span>
            <span class="font-display text-[21px] font-bold leading-[30px] text-white">ATLAS BARBER</span>
          </div>
          <p class="mt-2 text-[12px] text-stone">{{ t("footer.tagline") }}</p>
        </div>

        <nav class="flex flex-wrap gap-10 text-[14px] font-medium" aria-label="Footer navigation">
          <a :href="siteConfig.whatsapp" target="_blank" rel="noopener noreferrer" class="hover:text-copper">
            {{ t("footer.whatsapp") }}
          </a>
          <a :href="siteConfig.instagram" target="_blank" rel="noopener noreferrer" class="hover:text-copper">
            {{ t("footer.instagram") }}
          </a>
          <a :href="siteConfig.phoneHref" class="hover:text-copper">{{ t("footer.phone") }}</a>
        </nav>
      </div>

      <div
        class="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-taupe sm:flex-row sm:justify-between"
      >
        <span>{{ t("footer.copyright") }}</span>
        <span>{{ t("footer.place") }}</span>
      </div>
    </div>
  </footer>
</template>
