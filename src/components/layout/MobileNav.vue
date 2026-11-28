<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import LanguageSwitcher from "../LanguageSwitcher.vue";
import { siteConfig } from "../../data/siteConfig";

const { t } = useI18n();
const open = ref(false);

const links = [
  { key: "nav.services", href: "#services" },
  { key: "nav.gallery", href: "#gallery" },
  { key: "nav.reviews", href: "#reviews" },
  { key: "nav.visit", href: "#visit" },
];

function close() {
  open.value = false;
}
</script>

<template>
  <div class="md:hidden">
    <button
      type="button"
      class="flex size-10 items-center justify-center rounded-lg text-ink"
      :aria-expanded="open"
      aria-controls="mobile-menu"
      :aria-label="open ? 'Close menu' : 'Open menu'"
      @click="open = !open"
    >
      <span class="relative block h-[14px] w-5">
        <span
          class="absolute left-0 top-0 block h-[2px] w-5 bg-current transition-transform duration-200"
          :class="open && 'translate-y-[6px] rotate-45'"
        />
        <span
          class="absolute bottom-0 left-0 block h-[2px] w-5 bg-current transition-transform duration-200"
          :class="open && '-translate-y-[6px] -rotate-45'"
        />
      </span>
    </button>

    <div
      v-if="open"
      id="mobile-menu"
      class="absolute inset-x-0 top-[88px] z-40 border-b border-line bg-cream px-6 pb-8 pt-4 shadow-lg"
    >
      <nav class="flex flex-col gap-1">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="border-b border-line py-3 text-[15px] font-medium"
          @click="close"
        >
          {{ t(link.key) }}
        </a>
      </nav>
      <div class="mt-6 flex items-center justify-between gap-4">
        <LanguageSwitcher />
        <a
          :href="siteConfig.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-xl bg-copper px-4 py-2.5 text-[14px] font-semibold text-white"
          @click="close"
        >
          {{ t("nav.book") }}
        </a>
      </div>
    </div>
  </div>
</template>
