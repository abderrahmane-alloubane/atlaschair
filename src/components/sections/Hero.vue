<script setup lang="ts">
import { useI18n } from "vue-i18n";
import heroImage from "../../assets/images/atlas-0.jpg";
import { siteConfig } from "../../data/siteConfig";
import WhatsAppIcon from "../ui/WhatsAppIcon.vue";

const { t } = useI18n();
</script>

<template>
  <section id="top" data-section="hero" class="relative isolate overflow-hidden bg-ink">
    <div
      class="absolute inset-0 -z-20 bg-cover bg-center"
      :style="{ backgroundImage: `url(${heroImage})` }"
      aria-hidden="true"
    />
    <div class="absolute inset-0 -z-10 bg-ink/55" aria-hidden="true" />
    <div
      class="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-ink/90 via-ink/60 to-transparent md:w-3/4"
      aria-hidden="true"
    />

    <div class="container-site flex min-h-[640px] flex-col justify-center py-20 text-white">
      <div class="fade-up max-w-[800px]">
        <div class="mb-8 flex items-center gap-4">
          <span class="h-[3px] w-8 bg-copper" aria-hidden="true" />
          <p class="text-[12px] font-semibold uppercase tracking-[0.14em] text-cream-text">
            {{ t("hero.eyebrow") }}
          </p>
        </div>

        <h1
          class="font-display text-[clamp(46px,6.4vw,72px)] font-bold leading-[1.08] tracking-[-0.02em] text-white"
        >
          {{ t("hero.titleLine1") }}<br />
          {{ t("hero.titleLine2") }}
        </h1>

        <p class="mt-8 max-w-[640px] text-[18px] leading-8 text-cream-text">
          {{ t("hero.subtitle") }}
        </p>

        <div class="mt-10 flex flex-wrap items-center gap-6">
          <a
            :href="siteConfig.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-[52px] items-center gap-3 rounded-xl bg-green px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0f4023]"
          >
            <WhatsAppIcon />
            {{ t("hero.primary") }}
          </a>
          <a
            href="#services"
            class="text-[15px] font-medium text-cream-text transition-colors hover:text-white"
          >
            {{ t("hero.secondary") }}
          </a>
        </div>
      </div>
    </div>
  </section>

  <div class="h-[6px] w-full bg-copper" aria-hidden="true" />
</template>
