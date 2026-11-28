<script setup lang="ts">
import { useI18n } from "vue-i18n";
import LanguageSwitcher from "../LanguageSwitcher.vue";
import MobileNav from "./MobileNav.vue";
import { siteConfig } from "../../data/siteConfig";

const { t } = useI18n();

const links = [
  { key: "nav.services", href: "#services" },
  { key: "nav.gallery", href: "#gallery" },
  { key: "nav.reviews", href: "#reviews" },
  { key: "nav.visit", href: "#visit" },
];
</script>

<template>
  <header class="relative z-30 h-[88px] border-b border-line/70 bg-cream">
    <div class="container-site flex h-full items-center justify-between gap-8">
      <a href="#top" class="flex shrink-0 items-center gap-3" aria-label="Atlas Barber home">
        <span
          class="flex size-9 items-center justify-center rounded-[10px] bg-copper font-display text-[24px] font-bold leading-none text-white"
        >
          A
        </span>
        <span class="flex flex-col">
          <span class="font-display text-[23px] font-bold leading-6 tracking-[-0.01em]">ATLAS BARBER</span>
          <span class="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-taupe">
            CASABLANCA · EST. 2014
          </span>
        </span>
      </a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Main navigation">
        <a v-for="link in links" :key="link.href" :href="link.href" class="nav-link">
          {{ t(link.key) }}
        </a>
      </nav>

      <div class="hidden items-center gap-5 md:flex">
        <LanguageSwitcher />
        <a
          :href="siteConfig.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-10 items-center justify-center rounded-xl bg-copper px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#9a4407]"
        >
          {{ t("nav.book") }}
        </a>
      </div>

      <MobileNav />
    </div>
  </header>
</template>
